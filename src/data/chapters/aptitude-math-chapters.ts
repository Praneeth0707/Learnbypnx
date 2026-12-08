import type { LessonData } from '@/lib/types';

export const APTITUDE_MATH_TEXTBOOK_CHAPTERS: LessonData[] = [
  {
    slug: 'percentages',
    skillSlug: 'quantitative-aptitude',
    chapterGroup: 'Commercial & Quantitative Arithmetic',
    title: 'Aptitude: Percentages, Successive Changes, Reverse Percentages & Profit/Loss',
    levelNumber: 1,
    levelLabel: 'Level 1 — Core Quantitative Mastery',
    orderInLevel: 1,
    estimatedMinutes: 35,
    status: 'published',
    isFullTextbookChapter: true,
    aiGenerated: false,
    humanReviewedBy: 'LEARN BY PNX Curriculum Board',
    humanReviewedAt: '2026-12-08',
    learningObjectives: [
      'Convert seamlessly between fractions, decimals, and percentages using standard reciprocal equivalents.',
      'Calculate percentage increase, percentage decrease, and reverse (base) percentages without confusing the denominator.',
      'Derive and apply the successive percentage change formula x + y + (xy)/100.',
      'Solve multi-step Profit, Loss, Marked Price, and Discount problems accurately under exam time limits.',
    ],
    prerequisitesList: [
      { title: 'Fractions, Ratios & Decimals', href: '/academies/aptitude' },
    ],
    referencesList: [
      'NCERT Class 7 & Class 8 Mathematics — Comparing Quantities',
      'Standard Quantitative Aptitude Frameworks (SSC, Banking, UPSC CSAT, TSPSC)',
    ],
    relatedLessons: [
      { title: 'Mathematics: Quadratic Equations', href: '/learn/mathematics-linear-algebra/quadratic-equations' },
    ],
    summary:
      'Complete textbook chapter on Percentages: fraction-percent shortcuts, base-denominator precision, successive change derivations, reverse percentage traps, and Profit & Loss applications.',
    sections: [
      {
        number: 1,
        id: 'sec-a-intro',
        title: 'A. Introduction — Why Percentages Are the Universal Comparison Language',
        content:
          'The word "percent" comes from the Latin "per centum", meaning "for every hundred". A percentage expresses any fraction or ratio on a standardized scale out of 100 so radically different quantities can be compared fairly at a glance.',
        paragraphs: [
          'Suppose Student A scored 36 out of 45 in a Physics quiz, while Student B scored 64 out of 80 in Mathematics. Looking only at the raw numerators (36 vs 64) misleads you completely because the total marks differ. Converting both scores to a common base of 100 reveals that 36/45 = 80% and 64/80 = 80%—both students achieved the exact same relative mastery!',
          'That single idea makes percentages the backbone of almost every real-world numerical decision: bank interest rates, GST and income taxes, retail discounts, inflation indices, company profit margins, data interpretation charts, and competitive exams (SSC, IBPS, CAT, GATE General Aptitude, UPSC CSAT, and TSPSC). Master percentages thoroughly and topics like Profit & Loss, Simple & Compound Interest, Mixtures, and Data Interpretation become effortless.',
        ],
      },
      {
        number: 2,
        id: 'sec-b-fractions',
        title: 'B. Core Fundamentals & The Essential Fraction–Percentage Table',
        content:
          'Every percentage x% is strictly defined as the fraction x / 100. Memorizing key unit fractions turns slow decimal division into instant mental arithmetic.',
        katexFormula: 'x\\% = \\frac{x}{100}, \\quad \\text{Percentage Change} = \\frac{\\text{New Value} - \\text{Original Value}}{\\text{Original Value}} \\times 100\\%',
        tables: [
          {
            caption: 'High-Frequency Fraction to Percentage Equivalents',
            headers: ['Fraction', 'Percentage', 'Fraction', 'Percentage'],
            rows: [
              ['1 / 2', '50%', '1 / 8', '12.5%'],
              ['1 / 3', '33.33% (33 1/3%)', '1 / 9', '11.11%'],
              ['1 / 4', '25%', '1 / 11', '9.09%'],
              ['1 / 5', '20%', '1 / 12', '8.33%'],
              ['1 / 6', '16.67% (16 2/3%)', '3 / 8', '37.5%'],
              ['1 / 7', '14.28%', '5 / 8', '62.5%'],
            ],
          },
        ],
        paragraphs: [
          'Notice how powerful that table is in reverse: if an exam problem asks "Find 16.67% of 480", multiplying 0.1667 × 480 takes painful long multiplication—whereas recognizing 16.67% = 1/6 gives 480 ÷ 6 = 80 in one second!',
        ],
      },
      {
        number: 3,
        id: 'sec-c-concepts',
        title: 'C. Conceptual Deep Dive: Multiplier Method, Successive Changes & Reverse Percentages',
        content:
          'Three core principles prevent 95% of percentage errors: always anchor to the original base, multiply with decimal/fraction multipliers, and apply the successive-change identity carefully.',
        paragraphs: [
          '1. The Multiplier Method: Increasing a value V by r% produces V × (1 + r/100). Decreasing V by r% produces V × (1 - r/100). For example, increasing ₹600 by 15% gives 600 × 1.15 = ₹690; decreasing ₹600 by 15% gives 600 × 0.85 = ₹510.',
          '2. Reverse Percentage (Recovering the Original Base): Suppose a jacket costs ₹1,700 AFTER a 15% discount. A common trap is adding 15% of 1,700 (₹255) to get ₹1,955—which is WRONG because the 15% discount was taken on the ORIGINAL marked price, not on ₹1,700! Using the multiplier directly: Original × 0.85 = 1700 => Original = 1700 / 0.85 = ₹2,000.',
          '3. Successive Percentage Change Derivation: Suppose a price first changes by x% and then changes by y%. Starting from base 100, after the first change it becomes 100(1 + x/100). After the second change it becomes 100(1 + x/100)(1 + y/100) = 100 + x + y + (xy)/100. Subtracting the original 100 yields the exact net percentage change: x + y + (xy)/100. Use negative signs for decreases! For example, +20% followed by -20% is NOT 0%: +20 - 20 + (20 × -20)/100 = -4% net decrease!',
        ],
        katexFormula: '\\text{Net Change} = x + y + \\frac{x \\cdot y}{100}\\%',
      },
      {
        number: 4,
        id: 'sec-d-diagram',
        title: 'D. Visual Flow: Forward vs Reverse Percentage & Profit/Loss Chain',
        content:
          'Trace how Cost Price (CP), Marked Price (MP), and Selling Price (SP) connect through markup and discount multipliers.',
        mermaidDiagram: `flowchart LR
  CP["Cost Price (CP)"] -->|"Markup +m%"| MP["Marked Price (MP)"]
  MP -->|"Discount -d%"| SP["Selling Price (SP)"]
  CP -->|"Net Profit / Loss %"| SP`,
        diagramExplanation:
          'Diagram Explanation: Profit or Loss % is ALWAYS calculated on Cost Price (CP), whereas Discount % is ALWAYS calculated on Marked Price (MP). Never mix the two denominators! Combining both steps gives the net multiplier from CP to SP: SP = CP × (1 + m/100) × (1 - d/100).',
      },
      {
        number: 5,
        id: 'sec-e-worked',
        title: 'E. Worked Examples (Basic to Competitive Exam Level)',
        content:
          'Study all five worked problems carefully—notice both the standard algebraic solution and the fraction shortcut.',
        paragraphs: [
          'Example 1 (Basic Comparison): A town’s population rises from 25,000 to 28,500. Find the percentage increase. Solution: Increase = 28,500 - 25,000 = 3,500. Base = 25,000. Percentage increase = (3,500 / 25,000) × 100 = 14%.',
          'Example 2 (Reverse Percentage): After a 12.5% salary hike, Ananya’s new monthly pay is ₹54,000. What was her salary before the hike? Shortcut: 12.5% = 1/8, so new pay is 1 + 1/8 = 9/8 of old pay. Therefore (9/8) × Old = 54,000 => Old = 54,000 × (8/9) = ₹48,000. Verify: 1/8 of 48,000 is 6,000; 48,000 + 6,000 = 54,000.',
          'Example 3 (Compensation / Budget Constant): Sugar price rises by 25%. By what percent must a household reduce consumption to keep total spending unchanged? Derivation: 25% = 1/4, so new price is 5/4 of original. To keep Price × Quantity = 1, new Quantity must be 4/5 of original—a drop of 1/5 = 20%. General shortcut: an increase of a/b requires a decrease of a/(a+b) to keep product constant.',
          'Example 4 (Successive Discount & Profit): A shopkeeper marks goods 40% above Cost Price and offers a 20% discount. Find net profit %. Solution: Using successive formula with m = +40, d = -20: Net = 40 - 20 + (40 × -20)/100 = 20 - 8 = +12% profit.',
          'Example 5 (Same SP, Equal % Profit & Loss Trap): A trader sells two laptops for ₹45,000 each—one at 20% profit and the other at 20% loss. Find overall profit or loss %. Using successive equivalence: whenever two items share the SAME Selling Price and equal x% profit and x% loss, there is ALWAYS a net loss of (x² / 100)% = (20² / 100)% = 4% loss! (Proof: CP₁ = 45,000/1.2 = 37,500; CP₂ = 45,000/0.8 = 56,250; Total CP = 93,750 vs Total SP = 90,000 => Loss = 3,750 / 93,750 = 4%.)',
        ],
      },
      {
        number: 6,
        id: 'sec-f-mistakes',
        title: 'F. Common Mistakes & Exam Traps',
        content: 'Avoid these four common percentage traps under timed test pressure.',
        paragraphs: [
          '1. Adding Successive Percentages Directly: +10% then +10% is +21%, not +20% (due to compounding on the intermediate value).',
          '2. Swapping "of" and "by" Denominators: "A is 25% more than B" means B is the base (100 -> 125). Asking "B is what % less than A?" switches the base to A: (25 / 125) × 100 = 20%, NOT 25%!',
          '3. Computing Profit % on Selling Price: Standard commercial accounting computes Profit % = (Profit / CP) × 100 unless the question explicitly specifies "profit on selling price".',
        ],
      },
      {
        number: 7,
        id: 'sec-g-exercises',
        title: 'G. Practice Exercises & Step-by-Step Solutions',
        content: 'Solve these four problems on paper before revealing the solutions.',
        exercises: [
          {
            level: 'Basic',
            prompt: 'Compute 37.5% of 640 using fraction equivalents without a calculator.',
            hint: 'Recall that 1/8 = 12.5%, so 37.5% = 3/8.',
            solution: '37.5% = 3/8. Multiply (3/8) × 640 = 3 × 80 = 240.',
          },
          {
            level: 'Intermediate',
            prompt: 'A laptop’s price dropped by 10% in January and rose by 20% in February. What is the net percentage change?',
            hint: 'Apply x + y + (xy)/100 with x = -10 and y = +20.',
            solution: 'Net = -10 + 20 + (-10 × 20)/100 = +10 - 2 = +8% net increase.',
          },
          {
            level: 'Advanced',
            prompt: 'After paying 18% GST, a printer invoice totals ₹14,160. Find the pre-GST price.',
            hint: 'Pre-GST × 1.18 = 14,160.',
            solution: 'Pre-GST = 14,160 / 1.18 = 14,160 × (100 / 118) = ₹12,000. Check: 18% of 12,000 = 2,160; 12,000 + 2,160 = 14,160.',
          },
          {
            level: 'Expert',
            prompt: 'In an election between two candidates, 10% of registered voters did not cast votes, and 10% of votes cast were invalid. The winner won 54% of valid votes and won by a margin of 1,620 votes. How many voters were registered?',
            hint: 'Let total registered voters = N. Valid votes = 0.9 × 0.9 × N = 0.81N. Winner margin = (54% - 46%) = 8% of valid votes.',
            solution: 'Margin = 0.08 × 0.81N = 0.0648N = 1,620. Therefore N = 1,620 / 0.0648 = 25,000 registered voters.',
          },
        ],
      },
      {
        number: 8,
        id: 'sec-h-revision',
        title: 'H. Revision Formulas & Next Steps',
        content:
          'Memorize unit fractions (1/2 through 1/12), always verify which quantity sits in the denominator ("more than B" => B in denominator), use multipliers for reverse percentages, and apply x + y + xy/100 for successive shifts.',
        paragraphs: [
          'Next Steps: Apply these exact multipliers to Simple vs Compound Interest and Data Interpretation charts in the Practice Arena.',
        ],
      },
    ],
  },
  {
    slug: 'quadratic-equations',
    skillSlug: 'mathematics-linear-algebra',
    chapterGroup: 'Algebra & Polynomial Equations',
    title: 'Mathematics: Quadratic Equations, Formula Derivation, Discriminant & Applications',
    levelNumber: 2,
    levelLabel: 'Level 2 — Core Algebra',
    orderInLevel: 1,
    estimatedMinutes: 40,
    status: 'published',
    isFullTextbookChapter: true,
    aiGenerated: false,
    humanReviewedBy: 'LEARN BY PNX Curriculum Board',
    humanReviewedAt: '2026-12-08',
    learningObjectives: [
      'Recognize quadratic equations in standard form ax² + bx + c = 0 (a ≠ 0) and distinguish them from linear equations.',
      'Solve quadratics via three methods: Factoring, Completing the Square, and the Quadratic Formula.',
      'Derive the Quadratic Formula step by step by completing the square.',
      'Classify real vs complex roots using the discriminant Δ = b² - 4ac, and apply Vieta’s sum/product formulas.',
    ],
    prerequisitesList: [
      { title: 'Linear Equations & Algebraic Identities', href: '/paths/mathematics-linear-algebra' },
    ],
    referencesList: [
      'NCERT Class 10 Mathematics — Chapter 4: Quadratic Equations',
      'OpenStax College Algebra — Quadratic Equations & Functions',
    ],
    relatedLessons: [
      { title: 'Aptitude: Percentages', href: '/learn/quantitative-aptitude/percentages' },
    ],
    summary:
      'Complete textbook chapter on Quadratic Equations: geometric parabola intuition, factoring, completing the square, full derivation of the quadratic formula, discriminant analysis, Vieta’s relations, and real-world word problems.',
    sections: [
      {
        number: 1,
        id: 'sec-a-intro',
        title: 'A. Introduction — From Straight Lines to Curved Parabolas',
        content:
          'A quadratic equation is a second-degree polynomial equation in one variable x, written in standard form as ax² + bx + c = 0, where a, b, and c are real constants and strictly a ≠ 0.',
        paragraphs: [
          'Linear equations (mx + c = 0) model steady, constant rates—like walking at 5 km/h—and always produce straight lines with at most one intersection with the x-axis. Yet nature and engineering rarely move only in straight lines. Throw a cricket ball upward and gravity pulls it along a symmetric arch; expand a square garden by adding x meters to each side and area scales with x²; maximize a business’s revenue when raising price lowers quantity sold and profit follows an inverted arch.',
          'All of these phenomena are governed by quadratic expressions! Solving ax² + bx + c = 0 geometrically asks: "At which x-values does the curved parabola y = ax² + bx + c cross the horizontal x-axis (y = 0)?" Because a parabola can cross the x-axis twice, touch it at one vertex point, or miss it entirely, a quadratic equation can have two distinct real roots, one repeated real root, or two complex conjugate roots.',
        ],
      },
      {
        number: 2,
        id: 'sec-b-methods',
        title: 'B. Three Methods of Solution & Complete Derivation of the Quadratic Formula',
        content:
          'Every quadratic equation can be solved by factoring (when rational roots are tidy), completing the square (the foundational method), or the universal Quadratic Formula.',
        paragraphs: [
          'Method 1 — Factoring (Zero-Product Property): If two expressions multiply to zero (P · Q = 0), at least one must equal zero. For example, x² - 5x + 6 = 0 factors into (x - 2)(x - 3) = 0 because (-2) + (-3) = -5 and (-2)(-3) = +6. Setting each factor to zero yields x = 2 or x = 3.',
          'Method 2 & 3 — Completing the Square & Deriving the Quadratic Formula: Why does the famous formula work for EVERY quadratic? Let us derive it cleanly from ax² + bx + c = 0 (with a ≠ 0):',
          'Step 1: Divide every term by a to make the x² coefficient equal to 1: x² + (b/a)x + c/a = 0. Step 2: Move c/a to the right side: x² + (b/a)x = -c/a. Step 3: Add the square of half the x-coefficient, (b / 2a)² = b² / (4a²), to BOTH sides so the left side becomes a perfect square trinomial: (x + b/(2a))² = (b² - 4ac) / (4a²). Step 4: Take the square root of both sides (±) and isolate x:',
        ],
        katexFormula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}, \\qquad \\Delta = b^2 - 4ac',
      },
      {
        number: 3,
        id: 'sec-c-discriminant',
        title: 'C. The Discriminant (Δ) & Vieta’s Sum/Product Relations',
        content:
          'Before solving for x, the expression inside the square root—the discriminant Δ = b² - 4ac—immediately tells you the nature of the roots, while Vieta’s formulas link coefficients directly to the sum and product of roots.',
        tables: [
          {
            caption: 'Discriminant Classification & Geometric Meaning',
            headers: ['Condition on Δ = b² - 4ac', 'Nature of Roots', 'Parabola Graph Behavior'],
            rows: [
              ['Δ > 0', 'Two distinct real roots', 'Cuts the x-axis at 2 separate points'],
              ['Δ = 0', 'One repeated real root (x = -b / 2a)', 'Vertex touches the x-axis tangentially at 1 point'],
              ['Δ < 0', 'Two complex conjugate roots', 'Stays strictly above (a>0) or below (a<0) the x-axis'],
            ],
          },
        ],
        katexFormula: '\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha \\cdot \\beta = \\frac{c}{a}, \\qquad x_{\\text{vertex}} = -\\frac{b}{2a}',
        paragraphs: [
          'Vieta’s Relations save immense time on algebra and competitive exams: if α and β are the two roots of ax² + bx + c = 0, you never need to compute the square root just to find α + β (= -b/a) or αβ (= c/a) or α² + β² (= (α+β)² - 2αβ)!',
        ],
      },
      {
        number: 4,
        id: 'sec-d-diagram',
        title: 'D. Decision Flowchart for Choosing the Fastest Solving Strategy',
        content:
          'Follow this clean decision tree so you never waste minutes factoring an equation with irrational roots.',
        mermaidDiagram: `flowchart TD
  S["ax² + bx + c = 0"] --> C1{"Is b = 0 or c = 0?"}
  C1 -->|Yes| F1["Solve directly by square root or factoring out x"]
  C1 -->|No| C2{"Do ac factors quickly sum to b?"}
  C2 -->|Yes| F2["Factor into (px + q)(rx + s) = 0"]
  C2 -->|No| F3["Compute Δ = b² - 4ac and apply Quadratic Formula"]`,
        diagramExplanation:
          'Diagram Explanation: When c = 0 (like 3x² - 12x = 0), factor out x immediately: 3x(x - 4) = 0. When a, b, c are all nonzero and integers do not factor within ten seconds, switch straight to Δ = b² - 4ac and the Quadratic Formula—which works universally even for decimals, radicals, and complex roots.',
      },
      {
        number: 5,
        id: 'sec-e-worked',
        title: 'E. Multiple Worked Examples (Algebraic, Geometric & Word Problems)',
        content:
          'Work through all four examples below line by line.',
        paragraphs: [
          'Example 1 (Factoring with a > 1): Solve 2x² + 7x + 3 = 0. Here a·c = 2 × 3 = 6. Two numbers multiplying to 6 and summing to 7 are 6 and 1. Split the middle term: 2x² + 6x + x + 3 = 0 => 2x(x + 3) + 1(x + 3) = 0 => (2x + 1)(x + 3) = 0 => x = -1/2 or x = -3.',
          'Example 2 (Irrational Roots via Formula): Solve x² - 4x - 1 = 0. Here a=1, b=-4, c=-1. Discriminant Δ = (-4)² - 4(1)(-1) = 16 + 4 = 20 > 0. Thus x = (4 ± √20) / 2 = (4 ± 2√5) / 2 = 2 ± √5.',
          'Example 3 (Projectile Height Word Problem): A ball’s height (meters) after t seconds is h(t) = -5t² + 20t + 1. When does it reach its maximum height, and what is that height? Since a = -5 < 0, the parabola opens downward and peaks at its vertex: t = -b / (2a) = -20 / (2 × -5) = 2 seconds. Maximum height h(2) = -5(4) + 20(2) + 1 = 21 meters.',
          'Example 4 (Rectangular Garden Area): A rectangular courtyard is 4 meters longer than it is wide, and its area is 96 m². Find its dimensions. Let width = w (w > 0); length = w + 4. Equation: w(w + 4) = 96 => w² + 4w - 96 = 0 => (w + 12)(w - 8) = 0 => w = 8 or w = -12. Reject w = -12 because physical width must be positive! Width = 8 m, Length = 12 m.',
        ],
      },
      {
        number: 6,
        id: 'sec-f-mistakes',
        title: 'F. Common Mistakes & How to Avoid Them',
        content:
          'Check these four error sources every time you finish solving a quadratic.',
        paragraphs: [
          '1. Forgetting to Put the Equation in "= 0" Form First: Never apply factoring like x(x - 3) = 4 by claiming x = 4 or x - 3 = 4! Zero-product property ONLY holds when the right-hand side equals 0 (expand to x² - 3x - 4 = 0 first).',
          '2. Dividing Both Sides by Variable x: Solving x² = 5x by dividing by x loses the valid root x = 0! Always subtract 5x to factor x(x - 5) = 0.',
          '3. Sign Errors in -b and -4ac: When b = -6, -b is +6! When c is negative, -4ac becomes positive.',
          '4. Keeping Extraneous Negative Roots in Word Problems: Always check physical domain constraints (time ≥ 0, length > 0).',
        ],
      },
      {
        number: 7,
        id: 'sec-g-exercises',
        title: 'G. Practice Exercises & Detailed Solutions',
        content: 'Solve these four problems across difficulty levels before checking solutions.',
        exercises: [
          {
            level: 'Basic',
            prompt: 'Solve x² - 9x + 20 = 0 by factoring.',
            hint: 'Find two integers whose product is +20 and sum is -9.',
            solution: '(x - 4)(x - 5) = 0 => x = 4 or x = 5.',
          },
          {
            level: 'Intermediate',
            prompt: 'Find the values of k for which 3x² + kx + 12 = 0 has equal (repeated) real roots.',
            hint: 'Equal real roots occur strictly when Δ = b² - 4ac = 0.',
            solution: 'Δ = k² - 4(3)(12) = k² - 144 = 0 => k² = 144 => k = 12 or k = -12.',
          },
          {
            level: 'Advanced',
            prompt: 'If α and β are roots of 2x² - 6x + 3 = 0, find the value of α² + β² without finding α and β individually.',
            hint: 'Use α² + β² = (α + β)² - 2αβ with Vieta’s formulas.',
            solution: 'α + β = -(-6)/2 = 3, and αβ = 3/2. Therefore α² + β² = 3² - 2(3/2) = 9 - 3 = 6.',
          },
          {
            level: 'Expert',
            prompt: 'A boat travels 24 km upstream and 24 km back downstream in 5 hours total. If the river current flows at 2 km/h, find the boat’s speed in still water.',
            hint: 'Time = 24/(v - 2) + 24/(v + 2) = 5, with v > 2.',
            solution: '24(v + 2 + v - 2) / (v² - 4) = 5 => 48v = 5v² - 20 => 5v² - 48v - 20 = 0 => (5v + 2)(v - 10) = 0. Since v > 2, v = 10 km/h.',
          },
        ],
      },
      {
        number: 8,
        id: 'sec-h-revision',
        title: 'H. Revision Summary & Next Steps',
        content:
          'Standard form: ax² + bx + c = 0. Quadratic Formula: (-b ± √(b² - 4ac)) / 2a. Discriminant classifies real vs complex roots, Vieta links coefficients to root sums/products, and -b/(2a) locates the vertex.',
        paragraphs: [
          'Next Steps: Connect quadratic functions to Systems of Equations, Quadratic Inequalities, and Matrix Linear Algebra.',
        ],
      },
    ],
  },
];
