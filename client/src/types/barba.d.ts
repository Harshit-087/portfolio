declare module "@barba/core" {
  interface BarbaHookArgs {
    current: { container: Element; namespace?: string };
    next: { container: Element; namespace?: string };
  }

  interface BarbaTransition {
    name: string;
    leave?: (data: BarbaHookArgs) => Promise<void> | void;
    enter?: (data: BarbaHookArgs) => Promise<void> | void;
  }

  interface BarbaInitOptions {
    prevent?: (args: { el: Element; event?: Event; href?: string }) => boolean;
    preventRunning?: boolean;
    transitions?: BarbaTransition[];
  }

  interface BarbaCore {
    init: (options?: BarbaInitOptions) => void;
    destroy: () => void;
  }

  const barba: BarbaCore;
  export default barba;
}
