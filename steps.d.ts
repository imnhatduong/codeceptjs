/// <reference types='codeceptjs' />
/// <reference types="@codeceptjs/configure" />
type steps_file = typeof import("./steps_file");

declare namespace CodeceptJS {
  interface SupportObject {
    I: I;
    current: any;
  }
  interface Methods extends Playwright {}
  interface I extends ReturnType<steps_file> {}
  namespace Translation {
    interface Actions {}
  }
}
