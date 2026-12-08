/// <reference types="vite/client" />

// oxlint cannot read .vue files, so it needs this declaration. vue-tsc type-checks the components.
declare module "*.vue" {
  import type { DefineComponent } from "vue"
  const component: DefineComponent<object, object, unknown>
  export default component
}
