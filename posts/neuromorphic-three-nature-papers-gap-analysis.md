# Three Nature Papers in Eight Days — Bottlenecks, Loopholes, and Gaps I Can Fill
Vaibhav Yadav, 1 Jan 2027. Blog-ready draft. Sources cited; claims scoped.

## 1. MatMul-free LLM on Loihi 2 (Nature Computational Science, 16 Dec 2026, DOI 10.1038/s43588-026-01089-4)
370M model 99.7 tok/s, 25.1 mJ/token, ~2.5W chip, 8 chips; 2.7B quality comparable, no 2.5W number for 2.7B. Ternary weights, MLGRU replaces attention.
Bottlenecks: embedding/unembedding on host outside benchmark; training still GPU backprop; W8A16 (8-bit activations too lossy); fixed state = compressed summary, exact long recall unproven, Long Range Arena full-precision not ternary; Loihi research-only; idle/static power scales with chips; 90% pruning needed for 1.3B fit; baseline sensitivity (Jetson 1.55x faster, ~4.8x energy/token same-shape).
Gap for Vaibhav (simulation, no Loihi): ternary+MLGRU recall stress test — needle-in-haystack vs transformer at equal params, measure recall decay vs context; activation bit-width sweep; sparsity pattern vs quality. Python/PyTorch, publishable blog + GitHub.

## 2. Memristive cognitive map (Nature, 23 Dec 2026, DOI 10.1038/s41586-026-11456-w)
On-chip local predictive learning, no backprop, 100-room maze 16.28 vs 15.53 optimal, Tower of Hanoi, 25x VMM vs own CPU, 36.7x peak TOPS/W vs GPU peak (not whole system).
Bottlenecks: simulated maze, no robot; small state space; scaling to thousands/changing env untested; peak vs sustained; device variability/drift/endurance; TetraMem COI disclosed.
Gap: simulate cognitive-map learner in Python, scale maze 100→10k, dynamic obstacles, compare Dijkstra/A* energy proxy; add noise/drift model — where does near-optimal break? Directly extends nanowire MC/NL/G framing.

## 3. Memristor RAG (Nature Electronics, 21 Dec 2026, DOI 10.1038/s41928-026-01763-5)
28nm 36Mb (~4.5MB), biomedical RAG, 3.1x throughput/area measured, 137x energy, 174x projected.
Bottlenecks: capacity orders below GB vector DBs; projected vs measured; resistance drift, write endurance, update cost when corpus changes; analog distance resolution; single domain.
Gap: software simulation of analog retrieval noise — inject conductance noise/drift into FAISS retrieval, measure recall@k degradation, propose refresh/recalibration schedule. Ties to Advanced RAG Studio.

## Cross-cutting loopholes
- Headline conflation: smallest model power + largest model quality.
- Peak vs whole-system energy; host/periphery excluded.
- No continual-learning forgetting test; no adversarial/noise robustness; reproducibility (research chips, no public silicon).
- Benchmark narrowness: biomedical, maze, small LM.

## My 90-day plan
Weeks1-3 MLGRU recall simulation. 4-6 cognitive map scaling. 7-9 analog RAG noise. 10-12 write-up, blog series, email professors with results not just ideas.
Honesty: simulation ≠ hardware claim; state assumptions.
