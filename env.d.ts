// Values next.config.mjs inlines at build time (its `env` block), so they are
// always set, unlike real environment variables.
declare namespace NodeJS {
  interface ProcessEnv {
    readonly BUILD_YEAR: string;
  }
}
