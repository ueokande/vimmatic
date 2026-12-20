// Chromium exposes these methods behind ApiTabsSplitView ahead of @types/chrome.
type SplitTabs = typeof chrome.tabs & {
  createSplit?: (ids: [number, number]) => Promise<number>;
  unsplit?: (id: number) => Promise<void>;
};

function splitId(tab: chrome.tabs.Tab): number {
  if (tab.splitViewId === undefined) {
    throw new Error("This browser does not expose Split View");
  }
  if (tab.splitViewId < 0) {
    throw new Error("This tab is not in a split view");
  }
  return tab.splitViewId;
}

function requireSingle(tab: chrome.tabs.Tab) {
  if (tab.splitViewId !== undefined && tab.splitViewId >= 0) {
    throw new Error("Tab is already in a split view");
  }
}

function creationApi() {
  const tabs = chrome.tabs as SplitTabs;
  if (typeof tabs.createSplit !== "function") {
    throw new Error("Creating a split view is unavailable in this browser");
  }
  return tabs.createSplit.bind(tabs);
}

export async function splitAdjacent(tabId: number, offset: -1 | 1) {
  const createSplit = creationApi();
  const tab = await chrome.tabs.get(tabId);
  requireSingle(tab);
  const index = tab.index + offset;
  const neighbor =
    index < 0
      ? undefined
      : (await chrome.tabs.query({ windowId: tab.windowId, index }))[0];
  if (neighbor?.id === undefined)
    throw new Error("No adjacent tab in that direction");
  requireSingle(neighbor);
  if (tab.pinned !== neighbor.pinned || tab.groupId !== neighbor.groupId) {
    throw new Error("Both tabs must have the same pinned state and tab group");
  }
  await createSplit(offset === 1 ? [tabId, neighbor.id] : [neighbor.id, tabId]);
}

export async function splitTab(tabId: number, url?: string) {
  const createSplit = creationApi();
  const tab = await chrome.tabs.get(tabId);
  requireSingle(tab);
  if (url !== undefined) {
    // Create the pair atomically so a rejected navigation leaves no extra tab.
    const options = {
      windowId: tab.windowId,
      index: tab.index + 1,
      splitWithTabId: tabId,
      url,
      active: true,
    };
    await chrome.tabs.create(options);
    return;
  }
  const copy = await chrome.tabs.duplicate(tabId);
  if (copy?.id === undefined) throw new Error("Unable to duplicate tab");
  try {
    await createSplit([tabId, copy.id]);
  } catch (error) {
    await chrome.tabs.remove(copy.id);
    throw error;
  }
}

export async function focusSplit(tabId: number) {
  const tab = await chrome.tabs.get(tabId);
  const id = splitId(tab);
  const tabs = await chrome.tabs.query({ windowId: tab.windowId });
  const other = tabs.find((t) => t.id !== tabId && t.splitViewId === id);
  if (other?.id === undefined)
    throw new Error("Cannot find the other split tab");
  await chrome.tabs.update(other.id, { active: true });
}

export async function unsplit(tabId: number) {
  const tabs = chrome.tabs as SplitTabs;
  if (typeof tabs.unsplit !== "function")
    throw new Error("Separating split tabs is unavailable in this browser");
  await tabs.unsplit(splitId(await tabs.get(tabId)));
}
