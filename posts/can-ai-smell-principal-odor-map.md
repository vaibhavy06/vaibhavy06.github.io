# Can AI Smell? What the Principal Odor Map Actually Proved

A viral Reel says Google just dropped an AI that beat perfume experts. The real 2023 Science paper is more interesting — and more honest: a graph model predicted odour from molecular structure alone.

Short answer: AI cannot smell yet — but it can predict what a molecule will smell like, from structure alone, about as reliably as a trained human. That distinction is the whole story, and it is why a recent Instagram Reel by @cyborggirll is both exciting and slightly misleading.
The Reel's hook is a resume line — “built a machine learning model that can smell” — followed by three steps: grab the free OpenPOM model, feed it roughly 5,000 labelled molecules, then give it a “nose” with a gas sensor. I checked each claim against the primary paper and the open-source replication. Here is what survives.
First, the timeline
Google did not just drop this. The work is Lee et al., A principal odor map unifies diverse tasks in olfactory perception, published in Science in 2023 by Google Research and collaborators. OpenPOM, the free replication the Reel points to, is a separate open-source project by BioMachineLearning that re-implements the paper and integrates with DeepChem. Calling OpenPOM “Google's open smell model” merges two different things: the original research and a community replication.
Minty is a label a model can learn — if humans first agreed on what minty means. Photograph: Joshua T Polito, CC0, via Wikimedia Commons.
What the model actually does
Smell starts when volatile molecules reach receptors in the nose. Different molecules activate different receptor patterns, and the brain reads that pattern as an odour. The Reel's “shape” analogy is a useful simplification, but the paper does something more precise than shape-matching.
The researchers trained a message-passing graph neural network. Each molecule becomes a graph: atoms are nodes with properties such as valence and atomic number, bonds are edges. The network learns a 256-dimensional embedding — the Principal Odor Map (POM) — where molecules that smell similar sit near each other, and its output layer predicts odour descriptors such as fruity, minty, smoky, woody and sweet.
Training data came from the GoodScents and Leffingwell flavour and fragrance databases: about 5,000 molecules with human odour labels. OpenPOM's curated version contains 4,983 molecules and 138 descriptors, and reports a ROC-AUC of 0.8872 in five-fold cross-validation with an ensemble. That is a strong result for a small, noisy, subjective dataset — labels come from human perception, not a sensor.
The 53% claim, precisely
Reel claimWhat the paper shows
Tested on 400 molecules400 novel odorants were characterised; 77 were dropped (low intensity, redundancy, contamination), leaving 323 for final evaluation.
Beat perfume expertsA trained panel of at least 15 people rated odours with a 55-word lexicon. They were trained panellists, not necessarily perfumers.
AI better on over halfThe model's profile was closer to the panel mean than the median panellist for 53% of molecules.
AI smelled themPanellists smelled each odorant. The model never saw a sample — it predicted from molecular structure alone.

Read that last row again. The model matching a typical trained human without smelling anything is the remarkable part. It means structure contains enough information to predict perception — the map is real.
Where the “give it a nose” step breaks
OpenPOM takes a molecule — usually as a SMILES string — and predicts descriptors. A cheap gas sensor does the opposite job badly: it produces a broad electrical response to many gases at once. It does not output a SMILES string, identify which molecules are present, or separate coffee's hundreds of volatile compounds from the room around them.
Real electronic noses use arrays of partially selective sensors plus calibration and pattern recognition, and they still struggle with drift, humidity, temperature, mixtures and ageing. So wiring a single air-monitor sensor to OpenPOM does not create a smell detector. The missing piece is chemical identification: something must first tell the model which molecules are in the air, and at what concentration. That is analytical chemistry, not a prompt.
The Reel's simulated “FakeNose” demo — coffee in, “caramellic, nutty, roasted” out — is therefore a simulation of the idea, not evidence that the pipeline works on real air. Simulated demos are fine for learning. They should be labelled as simulated, especially on a resume.
Coffee is a mixture of hundreds of volatiles. Predicting “roasted” from one molecule is not the same as smelling a cup. Photograph via Wikimedia Commons, CC0.
How I would build this honestly

Stage 1 — structure to odour: run OpenPOM on known molecules, report ROC-AUC and per-descriptor errors, and compare against a fingerprint baseline.
Stage 2 — mixture problem: test whether averaging embeddings of known mixture components predicts the mixture label. This is an open research direction, not a solved step.
Stage 3 — sensing: use a sensor array, collect your own labelled data for a narrow set (coffee, mint, lemon, candle), control humidity and distance, and report confusion matrices across days to expose drift.
Stage 4 — connect them: only claim an electronic nose when sensor data, not typed molecule names, drives the prediction.

That project is defensible in an interview because every claim has a measurement behind it. “Built a model that can smell” is not.
Why it still matters
Digitising odour could help fragrance and flavour design, food quality, environmental monitoring and eventually health diagnostics — anywhere a chemical signature carries information. A reliable structure-to-odour map lets researchers screen candidate molecules before synthesising and smelling them. That is a real acceleration, even without a robot nose.
So yes, build it. Just describe it accurately: a graph neural network that predicts human odour perception from molecular structure, replicated in the open by OpenPOM — and a sensing problem that remains genuinely hard.
Sources

Lee, B. K. et al. (2023). A principal odor map unifies diverse tasks in olfactory perception. Science, 381(6661), 999–1006. Open-access manuscript.
BioMachineLearning. OpenPOM — open replication integrating with DeepChem.
DeepChem tutorial: Predict multi-label odor descriptors using OpenPOM.
Patel et al. (2025). Design principles from natural olfaction for electronic noses. Advanced Science. Article.
Inspiration: Instagram Reel by @cyborggirll.
