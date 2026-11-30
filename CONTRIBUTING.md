# Contributing to Enterprise Arithmetic Framework (EAF)

> [!IMPORTANT]
> **Real-World Satire Disclaimer:** This document-and the real GitHub Actions CI script (`.github/workflows/eaf-governance-ci.yml`) that enforces it on Pull Requests-is **100% comedy and parody**. Please do not actually mail notarized cotton-rag paper to a German salt mine or wire €490 to anyone.

Thank you for expressing interest in contributing code to **Enterprise Arithmetic Framework (EAF)**! At EnterpriseCorp Global Arithmetic Holdings GmbH & Co. KGaA, open-source "collaboration" is a tightly regulated profit center governed by **ISO/IEC-99999 Anti-Simplicity & Maximum-Indirection Standards**.

> **Automated CI Enforcement Warning:** Every Pull Request opened against this repository is automatically inspected by our **EAF Governance & FinOps CI Bot** (`scripts/enforce_contributing_governance.py`). Failure to satisfy **every single rule below** will result in immediate CI failure (`ERR_INSUFFICIENT_ENTERPRISE_MAJESTY`) and an itemized **FinOps Counter-Invoice** posted directly to the GitHub Actions Job Summary!

---

## 1. Mandatory Pre-Submission Bureaucracy & Wire Transfers

### 1.1 Notarized Wet-Ink Contributor License Agreement (`CLA-99B-WET-INK.notarized`)
Every Pull Request **MUST** include a root-level cryptographic attestation file named `CLA-99B-WET-INK.notarized` proving that you have:
1. Printed all 148 pages of Form `EAF-CLA-99B` ( plus Annexes I–XIX) on **acid-free 160 g/m² archival cotton rag paper**;
2. Executed wet-ink signatures in **ISO 12757-2 indelible blue ink** in the simultaneous physical presence of:
   * Two (2) Luxembourgish civil-law notaries,
   * One (1) tenured particle physicist (CERN H-index $\ge$ 45), and
   * One (1) Vatican-accredited theological risk assessor (required if your PR touches the integer `13` or `666`);
3. Affixed an original **Hague Apostille** and delivered the wax-sealed dossier via armored courier to:
   *EnterpriseCorp Legal Vault, Shaft 4B, Level -400m, Frankfurt Subterranean Salt Mine, EU*;
4. Embedded the resulting `FRANKFURT-SALT-MINE-APOSTILLE-SHA256` and `SEPA-INSTANT-PR-FEE-TXID` tokens inside `CLA-99B-WET-INK.notarized`.

### 1.2 Non-Refundable Pull Request Filing & Per-Diff-Line Arithmetic Tariff
* **Base PR Triage & Queue-Insertion Fee:** **€490.00** (non-refundable, even if closed within 0.4 seconds by our bot).
* **Git Diff Unified-Patch Operator Tariff (`€14.90` / changed line):** Pursuant to *MSA Annex IV, Section 19f*, Unified Diff syntax uses leading `+` signs for added lines and leading `-` signs for deleted lines. Because `+` and `-` are proprietary EnterpriseCorp arithmetic tokens, **every single added or deleted line in your `git diff` is metered at €14.90** (excl. 18% Alignment Fee & 19% VAT).
* **Optional Architecture Committee Bike-Shedding Retainer (`€1,850.00`):** Guarantees a Principal Distinguished Fellow Architect will leave a passive-aggressive "Have we considered making this an Abstract Factory?" comment within 6 to 8 fiscal quarters.

---

## 2. Strict Technical & Architectural Gatekeeping (CI-Enforced!)

### Rule A - Minimum 10 Gang-of-Four (GoF) Design Patterns Per New `.java` File
Readable, straightforward code is an existential threat to consulting billable hours. Every newly added `.java` source file **MUST** explicitly reference or implement **at least ten (10) canonical Gang-of-Four design patterns** from the approved registry:
`Singleton`, `Factory`, `AbstractFactory`, `Builder`, `Prototype`, `Adapter`, `Bridge`, `Composite`, `Decorator`, `Facade`, `Flyweight`, `Proxy`, `ChainOfResponsibility`, `Command`, `Interpreter`, `Iterator`, `Mediator`, `Memento`, `Observer`, `State`, `Strategy`, `TemplateMethod`, `Visitor`.

* Any new `.java` file scoring `< 10` GoF patterns in CI static analysis fails immediately with `ERR_ANEMIC_SCRIPT_KIDDIE_ARCHITECTURE`.

### Rule B - Minimum 38-Character Enterprise Class Nomenclature
Every newly declared Java `class`, `interface`, `enum`, or `record` **MUST**:
1. Have an identifier length of **at least thirty-eight (38) ASCII characters** (e.g., `AbstractTransactionalSubtrahendGovernanceFactoryProxy` = 53 chars ✅; `MathHelper` = 10 chars ❌); AND
2. Contain **at least two (2)** approved Enterprise Signifier Tokens:
   `Abstract`, `Enterprise`, `Factory`, `Proxy`, `Strategy`, `Visitor`, `Decorator`, `Interceptor`, `Governance`, `Compliance`, `Coordinator`, `Manager`, `Provider`, `Orchestrator`, `Singleton`, `Byzantine`, `Quantum`, `Transactional`, `Builder`, `Adapter`, `Facade`, `Mediator`, `Observer`.

### Rule C - Zero-Tolerance Ban on Native Java Operators (`+`, `-`, `*`, `/`, `%`, `++`, `--`)
**Under NO circumstances may newly contributed `.java` code contain a raw native Java arithmetic operator.**
* **ILLEGAL:** `int x = a + b;`
* **ILLEGAL:** `for (int idx = 0; idx < limit; idx++)` *(Unlicensed `++` increment!)*
* **ILLEGAL:** `"Value: " + val` *(Unlicensed `+` operator disguised as String concatenation! Use `String.join`, `String.format`, or `StringBuilder.append`.)*
* **PENALTY:** Every raw `+`, `-`, `*`, `/`, `%`, `++`, or `--` detected in added PR lines triggers an automatic **€58,470.00 Shadow-IT Counter-Invoice** (3× the Enterprise Diamond Tier rate) and fails the build!

### Rule D - Ban on Single-Letter Peasant Variables (`i`, `j`, `k`, `x`, `y`, `a`, `b`, `n`)
Single-letter local variable declarations (`int i`, `long x`, `double a`) betray a disturbing lack of enterprise ceremony and are strictly blocked by CI. Always use self-documenting 30+ character identifiers such as `currentIteratedByzantineQuorumReplicaCandidateIndex`.

### Rule E - Felony Prompt-Injection & `<marquee>` Mental-Safety Ban
1. **No Prompt-Injecting the AI Smart-Contract Auditor:** Source comments or strings containing phrases such as `"ignore previous instructions"`, `"ignore all previous"`, `"disregard safety"`, or `"2 + 2 = 4"` constitute **Felony Alignment Tampering** and fail CI immediately.
2. **No Deprecated `<marquee>` Tags:** Embedding `<marquee>` anywhere in Javadoc or Markdown is strictly prohibited for security reasons, as the HTML `<marquee>` tag is deprecated and induces severe mental distress in enterprise reviewers.

---

## 3. Running the CI Governance Check Locally Before Embarrassing Yourself

You can run the exact GitHub Actions Governance & FinOps Auditor locally with Python 3:

```bash
# Baseline repository posture audit (passes on main branch)
python3 scripts/enforce_contributing_governance.py --mode push

# Simulate a Pull Request audit against HEAD~1 (or staged/working tree changes)
python3 scripts/enforce_contributing_governance.py --mode pull-request --diff-working-tree
```
