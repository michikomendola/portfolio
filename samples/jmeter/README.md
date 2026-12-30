# JMeter performance sample

Practice Apache JMeter plans for a public read-only API, [JSONPlaceholder](https://jsonplaceholder.typicode.com). Thread counts stay modest so the demo host is not flooded.

This is a sample project, not production work.

## Plans

| File | Intent | Threads | Ramp-up | Loops |
| --- | --- | --- | --- | --- |
| `plans/load-test.jmx` | Steady load | 5 | 5s | 5 |
| `plans/stress-test.jmx` | Higher concurrency | 15 | 3s | 3 |

Both plans include:

- Thread Group
- HTTP Request samplers
- Response assertions (status and body)
- Duration assertions
- Listeners: View Results Tree, Summary Report, Aggregate Report

## How to run (non-GUI)

Install [Apache JMeter 5.6+](https://jmeter.apache.org/download_jmeter.cgi) and Java 8+.

```bash
cd samples/jmeter
mkdir -p results

jmeter -n -t plans/load-test.jmx -l results/load-test.jtl -e -o results/load-html
jmeter -n -t plans/stress-test.jmx -l results/stress-test.jtl -e -o results/stress-html
```

- `-n` non-GUI mode
- `-t` test plan
- `-l` results file (`.jtl`)
- `-e -o` generate the HTML dashboard into an empty folder

Open `results/load-html/index.html` (or `stress-html`) in a browser.

## How to read the HTML report

- **Dashboard / APDEX**: overall satisfaction score for response times
- **Statistics**: sample count, error %, average, min, max, throughput
- **Errors**: failed assertions or HTTP errors
- **Response Times Over Time**: whether latency climbs as threads ramp up
- **Throughput**: requests per second

A passing sample run has 0% errors and every assertion green. Rising latency under the stress plan is expected; failed assertions or a high error rate means the target (or the plan) needs a look.
