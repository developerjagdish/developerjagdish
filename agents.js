async function propose(brief, tools) {
  const [patch, tests] =
    await Promise.all([
      tools.build(brief),
      tools.writeTests(brief),
    ]);

  const report = await tools.check(
    patch,
    tests,
  );

  return {
    next: report.ok ? "review" : "revise",
    patch, tests, report,
  };
}

const { isDeepStrictEqual: equal } =
  require("node:util");

const tools = {
  build: () => ids => [...new Set(ids)],
  writeTests: () => [
    [[3, 1, 3], [3, 1]],
    [[0, 0, 2], [0, 2]],
    [[], []],
  ],
  check: (run, cases) => ({
    ok: cases.length > 0 && cases.every(
      ([input, want]) =>
        equal(run(input), want)
    ),
  }),
};

const brief = "Deduplicate IDs in order";
propose(brief, tools).then(({ next }) => {
  console.log(next);
});
