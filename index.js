export function status() {
  return "fixture-ready";
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(status());
}

