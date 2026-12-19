---
'@kern-ui/ui': patch
---

Two compatibility fixes found while adding React 18 and package-export checks to CI:

- `asChild` composition now reads the child element's `ref` from the right place for the installed React major version (props in React 19, the element in React 18). React 18 development builds no longer log a "`ref` is not a prop" warning when rendering a component with `asChild`.
- The `exports` map now declares separate `import` and `require` conditions with matching `.d.ts` and `.d.cts` type declarations, so the CommonJS build resolves its types correctly in Node16 resolution. `publint` and `@arethetypeswrong/cli` both pass.
