export const EventUseCase = Symbol("EventUseCase");
export interface EventUseCase {
  registerEvents(): void;
}
