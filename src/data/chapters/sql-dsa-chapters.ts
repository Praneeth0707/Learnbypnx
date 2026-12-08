import type { LessonData } from '@/lib/types';

export const SQL_DSA_TEXTBOOK_CHAPTERS: LessonData[] = [
  {
    slug: 'sql-joins',
    skillSlug: 'sql-data-modeling',
    chapterGroup: 'Relational Queries & Multi-Table Joins',
    title: 'SQL Joins: INNER, LEFT, RIGHT, FULL OUTER, CROSS & Self-Joins',
    levelNumber: 2,
    levelLabel: 'Level 2 — Core Relational Querying',
    orderInLevel: 1,
    estimatedMinutes: 35,
    status: 'published',
    isFullTextbookChapter: true,
    aiGenerated: false,
    humanReviewedBy: 'LEARN BY PNX Curriculum Board',
    humanReviewedAt: '2026-12-08',
    learningObjectives: [
      'Explain why relational databases split entities into separate normalized tables connected by primary and foreign keys.',
      'Write accurate INNER, LEFT, RIGHT, FULL OUTER, CROSS, and Self-Join queries with clear ON conditions.',
      'Spot WHERE-clause traps that accidentally turn a LEFT JOIN back into an INNER JOIN.',
      'Predict row counts across 1-to-1, 1-to-many, and many-to-many join cardinalities and index join keys.',
    ],
    prerequisitesList: [
      { title: 'SELECT, WHERE & Primary/Foreign Keys', href: '/paths/sql-data-modeling' },
    ],
    referencesList: [
      'PostgreSQL Official Documentation — Joined Tables & Table Expressions',
      'SQLite Documentation — Query Planner & JOIN Optimization',
    ],
    relatedLessons: [
      { title: 'Linked Lists (Data Structures)', href: '/learn/data-structures-algorithms/linked-lists' },
    ],
    summary:
      'Complete textbook guide to SQL Joins: relational normalization, INNER/LEFT/RIGHT/FULL/SELF joins, row-multiplication pitfalls, NULL traps, and runnable SQLite examples.',
    sections: [
      {
        number: 1,
        id: 'sec-a-intro',
        title: 'A. Introduction — Why Relational Databases Split & Rejoin Tables',
        content:
          'A SQL JOIN combines columns from two or more tables into a single result set based on a logical matching condition—almost always comparing a child table’s foreign key against a parent table’s primary key.',
        paragraphs: [
          'Suppose an online bookstore stored customer name, phone number, and city inside every single row of an orders table. If a loyal customer placed forty orders and changed her phone number once, you would have to locate and update forty separate rows—risking partial updates and contradictory records. Relational design avoids that duplication by separating customers into a `customers` table and purchases into an `orders` table linked by `customer_id`.',
          'Because clean data lives across multiple specialized tables, you need a reliable way to recombine them whenever you generate an invoice, build a dashboard, or verify permissions. That is the exact job of SQL `JOIN`. Understanding how each join type treats matching and non-matching rows is one of the highest-leverage skills in software engineering, data analysis, and backend systems.',
        ],
      },
      {
        number: 2,
        id: 'sec-b-prereq',
        title: 'B. Prerequisites & Key Terminology',
        content:
          'To master joins, ensure you understand Primary Keys (unique, non-null row identifiers), Foreign Keys (columns referencing another table’s primary key), and NULL (the SQL marker for missing or unknown values).',
        paragraphs: [
          'Remember one golden rule about `NULL` in SQL: `NULL = NULL` never evaluates to TRUE—it evaluates to UNKNOWN! Because join `ON` conditions keep rows only where the condition is TRUE, two rows with `NULL` in their join columns will NOT match each other.',
        ],
      },
      {
        number: 3,
        id: 'sec-c-types',
        title: 'C. Detailed Conceptual Breakdown of All Join Types',
        content:
          'Every SQL join begins conceptually with pairs of rows from Left Table (A) and Right Table (B), then decides which matched and unmatched rows survive.',
        tables: [
          {
            caption: 'SQL Join Types Compared',
            headers: ['Join Type', 'Matched Rows', 'Unmatched Left (A)', 'Unmatched Right (B)', 'Typical Use Case'],
            rows: [
              ['INNER JOIN', 'Included', 'Dropped', 'Dropped', 'Orders that definitely have a valid customer'],
              ['LEFT (OUTER) JOIN', 'Included', 'Kept (B cols = NULL)', 'Dropped', 'All learners, even those with 0 orders yet'],
              ['RIGHT (OUTER) JOIN', 'Included', 'Dropped', 'Kept (A cols = NULL)', 'Mirror of LEFT JOIN (often rewritten as LEFT)'],
              ['FULL OUTER JOIN', 'Included', 'Kept (B cols = NULL)', 'Kept (A cols = NULL)', 'Reconciling two ledgers to spot gaps on either side'],
              ['CROSS JOIN', 'Cartesian A × B', 'N/A', 'N/A', 'Generating every (size × color) product matrix'],
              ['SELF JOIN', 'Table joined to itself', 'Depends on INNER/LEFT', 'Depends on INNER/LEFT', 'Employees paired with their manager_id in same table'],
            ],
          },
        ],
        paragraphs: [
          '1. INNER JOIN: Returns only pairs where the `ON` condition evaluates to TRUE. If a customer has never placed an order, they disappear from an `INNER JOIN` between `customers` and `orders`.',
          '2. LEFT JOIN: Guarantees every row from the left table appears at least once in the output. If a left row has zero matches on the right, SQL fills all right-table columns with `NULL`. Adding `WHERE right_table.id IS NULL` after a `LEFT JOIN` is the classic anti-join pattern used to find "customers with zero orders" or "users without a profile".',
          '3. FULL OUTER JOIN & CROSS JOIN: `FULL OUTER JOIN` preserves unmatched rows from both sides. `CROSS JOIN` takes no `ON` clause and pairs every row of A with every row of B (3 sizes × 4 colors = 12 combinations).',
          '4. Self-Join: Joins a table to itself using two distinct table aliases (e.g., `employees e LEFT JOIN employees mgr ON e.manager_id = mgr.id`). Without aliases, SQL cannot tell which copy of the table you are referencing.',
        ],
      },
      {
        number: 4,
        id: 'sec-d-diagram',
        title: 'D. Visual Join Matching & Multi-Table Pipeline',
        content:
          'SQL logically executes `FROM` and `JOIN` clauses BEFORE `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, and `ORDER BY`.',
        mermaidDiagram: `erDiagram
  LEARNERS ||--o{ ORDERS : places
  PRODUCTS ||--o{ ORDERS : appears_in
  LEARNERS {
    int id PK
    text name
    text domain
  }
  PRODUCTS {
    int id PK
    text name
    int price_inr
  }
  ORDERS {
    int id PK
    int learner_id FK
    int product_id FK
    int qty
  }`,
        diagramExplanation:
          'Diagram Explanation: Each learner can place zero or many orders (`||--o{`), and each order references both a `learner_id` and a `product_id`. Joining `learners -> orders -> products` reconstructs who bought what and at what price without storing redundant names inside `orders`.',
      },
      {
        number: 5,
        id: 'sec-e-worked',
        title: 'E. Worked Examples (Run Directly Against In-Browser SQLite)',
        content:
          'Run and modify the live SQLite query below—our in-browser `sql.js` sandbox preloads `learners`, `orders`, and `products` automatically.',
        codeBlocks: [
          {
            title: 'LEFT JOIN: Show All Learners Including Those with Zero Orders',
            language: 'sql',
            runnable: true,
            code: `SELECT
  l.id,
  l.name AS learner_name,
  COALESCE(p.name, 'No purchase yet') AS item_name,
  COALESCE(o.qty, 0) AS qty,
  COALESCE(o.qty * p.price_inr, 0) AS total_inr
FROM learners l
LEFT JOIN orders o ON l.id = o.learner_id
LEFT JOIN products p ON o.product_id = p.id
ORDER BY l.id;`,
            expectedOutput: '1 | Aarav | Algorithms Workbook | 2 | 998 ... (and Meera with 0)',
          },
        ],
        paragraphs: [
          'Walkthrough of why Meera (id=4) survives above: When `learners` is `LEFT JOIN`ed to `orders`, Meera has no row in `orders`, so `o.product_id` and `o.qty` become `NULL`. Crucially, the second join to `products` is ALSO a `LEFT JOIN`—had we written `INNER JOIN products`, Meera’s `NULL` `o.product_id` would have failed to match and silently dropped her from the report!',
        ],
      },
      {
        number: 6,
        id: 'sec-f-performance',
        title: 'F. Advanced Concepts: Join Algorithms, Cardinality Explosions & Indexing',
        content:
          'Under the hood, database query planners execute joins using Nested Loop Joins, Hash Joins, or Sort-Merge Joins depending on table size, memory budgets, and available B-tree indexes.',
        paragraphs: [
          '1. Join Execution Strategies: In a Nested Loop Join, the database scans each row of the outer table and probes an index on the inner table—making it ultra-fast when the outer table is filtered down to 20 rows and the inner table has an index on the foreign key. In a Hash Join, the engine builds an in-memory hash table on the smaller table and streams the larger table once in O(N + M) time—ideal for large analytical aggregations without pre-sorted keys. In a Sort-Merge Join, both inputs are already sorted on the join key (via B-tree index or explicit sort) and merged cleanly in a single forward pass.',
          '2. Always Index Foreign Keys: In PostgreSQL and SQLite, declaring `REFERENCES learners(id)` enforces integrity, yet does NOT automatically create an index on `orders(learner_id)`! Adding `CREATE INDEX idx_orders_learner ON orders(learner_id);` turns an O(N × M) scan into fast indexed lookups and also speeds up `DELETE FROM learners` parent integrity checks.',
          '3. Preventing Many-to-Many Row Multiplication: Suppose a learner placed 3 orders and earned 4 certificates. Joining `learners` directly to BOTH `orders` AND `certificates` in one `SELECT` creates 3 × 4 = 12 cartesian combinations per learner—silently multiplying `SUM(order_total)` by 4×! The clean fix is pre-aggregating each child table independently inside Common Table Expressions (`WITH order_totals AS (...), cert_counts AS (...)`) and joining those 1-row-per-learner summaries to `learners`.',
        ],
      },
      {
        number: 7,
        id: 'sec-g-mistakes',
        title: 'G. Common Mistakes & SQL Debugging Checklist',
        content:
          'Avoid these four frequent SQL join bugs that pass syntax checks yet return quietly wrong numbers.',
        paragraphs: [
          'Mistake 1 — Filtering the Right Table in `WHERE` After a `LEFT JOIN`: Writing `LEFT JOIN orders o ON l.id = o.learner_id WHERE o.qty >= 1` eliminates all `NULL` unmatched rows because `NULL >= 1` evaluates to UNKNOWN! That silently converts your `LEFT JOIN` into an `INNER JOIN`. Fix: Place right-table predicates inside the `ON` clause (`LEFT JOIN orders o ON l.id = o.learner_id AND o.qty >= 1`), preserving learners with zero qualifying orders.',
          'Mistake 2 — Ambiguous Column Names: Writing `SELECT id` when both `learners` and `orders` have an `id` column fails with `ambiguous column name: id`. Always qualify every column with a short readable alias (`l.id`, `o.id`, `p.name`).',
          'Mistake 3 — Missing or Incorrect `ON` Predicates: Omitting an `ON` condition or accidentally joining `o.id = l.id` instead of `o.learner_id = l.id` produces nonsensical matches or an accidental Cartesian explosion.',
          'Mistake 4 — Comparing `NULL` Values with `=`: Two rows that both have `NULL` in an optional `mentor_id` column will NOT match under `a.mentor_id = b.mentor_id`. In PostgreSQL or modern SQLite, use `IS NOT DISTINCT FROM` when `NULL`s should intentionally match.',
        ],
      },
      {
        number: 8,
        id: 'sec-h-exercises',
        title: 'H. Practice Exercises & Detailed Solutions',
        content: 'Write and test queries for these three challenges.',
        exercises: [
          {
            level: 'Basic',
            prompt:
              'Write an `INNER JOIN` returning `learner_name`, `product_name`, and `qty` for every order placed.',
            hint: 'Join `orders o` with `learners l` on `o.learner_id = l.id` and `products p` on `o.product_id = p.id`.',
            solution:
              'SELECT l.name AS learner_name, p.name AS product_name, o.qty\nFROM orders o\nINNER JOIN learners l ON o.learner_id = l.id\nINNER JOIN products p ON o.product_id = p.id;',
          },
          {
            level: 'Intermediate',
            prompt:
              'Find the names of all `learners` who have NOT placed any order (anti-join pattern).',
            hint: 'Use `LEFT JOIN orders o ON l.id = o.learner_id` and filter `WHERE o.id IS NULL`.',
            solution:
              'SELECT l.name\nFROM learners l\nLEFT JOIN orders o ON l.id = o.learner_id\nWHERE o.id IS NULL;',
          },
          {
            level: 'Advanced',
            prompt:
              'Compute total revenue (`SUM(o.qty * p.price_inr)`) per learner, ensuring learners with zero orders still show `0` instead of `NULL`.',
            hint: 'Use `LEFT JOIN`, `COALESCE(SUM(...), 0)`, and `GROUP BY l.id, l.name`.',
            solution:
              'SELECT l.name, COALESCE(SUM(o.qty * p.price_inr), 0) AS revenue_inr\nFROM learners l\nLEFT JOIN orders o ON l.id = o.learner_id\nLEFT JOIN products p ON o.product_id = p.id\nGROUP BY l.id, l.name\nORDER BY revenue_inr DESC;',
          },
        ],
      },
      {
        number: 9,
        id: 'sec-i-revision',
        title: 'I. Revision Summary & Next Steps',
        content:
          'Choose INNER JOIN when matches must exist on both sides, LEFT JOIN when preserving all primary rows, filter right tables inside ON rather than WHERE, index foreign keys, and pre-aggregate child tables to prevent row multiplication.',
        paragraphs: [
          'Next Steps: Study Window Functions (`ROW_NUMBER()`, `RANK()`, running totals), Common Table Expressions (`WITH`), and reading `EXPLAIN QUERY PLAN`.',
        ],
      },
    ],
  },
  {
    slug: 'linked-lists',
    skillSlug: 'data-structures-algorithms',
    chapterGroup: 'Linear Data Structures',
    title: 'Data Structures: Linked Lists (Singly, Doubly, Reversal & Cycle Detection)',
    levelNumber: 2,
    levelLabel: 'Level 2 — Core Data Structures',
    orderInLevel: 2,
    estimatedMinutes: 35,
    status: 'published',
    isFullTextbookChapter: true,
    aiGenerated: false,
    humanReviewedBy: 'LEARN BY PNX Curriculum Board',
    humanReviewedAt: '2026-12-08',
    learningObjectives: [
      'Contrast contiguous arrays with pointer-linked nodes in memory, cache locality, and Big-O complexity.',
      'Implement a Singly Linked List from scratch with prepend, append, search, delete, and O(1)-space iterative reversal.',
      'Explain Doubly Linked Lists (used in LRU caches and browser history) and Circular Linked Lists.',
      'Apply the Fast & Slow pointer technique (Floyd’s algorithm) to find midpoints and detect cycles in O(1) space.',
    ],
    prerequisitesList: [
      { title: 'Big-O Complexity & Contiguous Arrays', href: '/paths/data-structures-algorithms' },
    ],
    referencesList: [
      'Cormen, Leiserson, Rivest, Stein — Introduction to Algorithms (Elementary Data Structures)',
    ],
    relatedLessons: [
      { title: 'SQL Joins', href: '/learn/sql-data-modeling/sql-joins' },
    ],
    summary:
      'Complete textbook chapter on Linked Lists: node-pointer architecture, arrays vs linked lists comparison, singly/doubly/circular variants, in-place reversal, and Floyd’s cycle detection.',
    sections: [
      {
        number: 1,
        id: 'sec-a-intro',
        title: 'A. Introduction — Breaking Free of Contiguous Memory',
        content:
          'A Linked List is a linear data structure where elements are NOT stored side-by-side in a single contiguous block of memory; instead, each element lives inside an independent Node that carries its data plus a reference (pointer) to the next node.',
        paragraphs: [
          'Arrays are wonderfully fast when you know an index (`arr[42]`), because memory sits in one contiguous block and the CPU computes the address in a single addition. However, inserting a new element at index 0 of a 1,000,000-element array forces the CPU to shift all 1,000,000 elements one slot to the right—an O(n) operation.',
          'Linked lists trade constant-time random indexing for constant-time pointer rewiring. To insert a new node at the front (`head`) of a linked list, you simply create one node, point its `next` reference to the old `head`, and update `head`—taking O(1) time regardless of whether the list holds 5 items or 5 million items.',
        ],
      },
      {
        number: 2,
        id: 'sec-b-comparison',
        title: 'B. Memory Model & Arrays vs Linked Lists Comparison',
        content:
          'Understanding exact Big-O and hardware cache trade-offs prevents misusing linked lists where arrays win.',
        tables: [
          {
            caption: 'Dynamic Array vs Singly Linked List',
            headers: ['Operation', 'Dynamic Array', 'Singly Linked List', 'Why?'],
            rows: [
              ['Access index i', 'O(1)', 'O(n)', 'Array computes base + i*size; list must walk i pointers'],
              ['Insert / Delete at Head', 'O(n)', 'O(1)', 'Array shifts all items; list rewires 1 head pointer'],
              ['Insert at Tail', 'O(1) amortized', 'O(1) with tail ptr', 'Otherwise O(n) traversal to find last node'],
              ['Extra Memory per Item', '0 (or slack)', '1 pointer (8 bytes)', 'Each node stores a `next` reference'],
              ['CPU Cache Locality', 'Excellent', 'Poor (pointer chasing)', 'Contiguous bytes load together in CPU cache lines'],
            ],
          },
        ],
      },
      {
        number: 3,
        id: 'sec-c-diagram',
        title: 'C. Diagram: Singly Linked List & In-Place Pointer Reversal',
        content:
          'Trace how `head` anchors the chain and how the final node terminates cleanly with `null` (`None`).',
        mermaidDiagram: `flowchart LR
  H["head"] --> N1["10 | next"]
  N1 --> N2["20 | next"]
  N2 --> N3["30 | next"]
  N3 --> NULL["null"]`,
        diagramExplanation:
          'Diagram Explanation: Each box represents an allocated Node object in heap memory containing a `value` field and a `next` pointer. To reverse this list in O(1) extra space, we maintain three pointers—`prev = null`, `curr = head`, and `nextTemp`—flipping `curr.next = prev` one node at a time before advancing `prev = curr` and `curr = nextTemp`.',
      },
      {
        number: 4,
        id: 'sec-d-implementation',
        title: 'D. Worked Implementation: Build, Reverse & Detect Cycles (Runnable JS)',
        content:
          'Study and run this clean JavaScript implementation demonstrating node creation, head insertion, in-place reversal, and Floyd’s Tortoise & Hare middle-finder.',
        codeBlocks: [
          {
            title: 'Singly Linked List: Prepend, Reverse & Find Middle',
            language: 'javascript',
            runnable: true,
            code: `class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

function fromArray(items) {
  let head = null;
  for (let i = items.length - 1; i >= 0; i--) {
    head = new Node(items[i], head);
  }
  return head;
}

function toArray(head) {
  const out = [];
  let curr = head;
  while (curr) {
    out.push(curr.value);
    curr = curr.next;
  }
  return out;
}

function reverseList(head) {
  let prev = null;
  let curr = head;
  while (curr) {
    const nextTemp = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nextTemp;
  }
  return prev;
}

function findMiddle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow ? slow.value : null;
}

const list = fromArray([10, 20, 30, 40, 50]);
console.log("Original:", toArray(list));
console.log("Middle value:", findMiddle(list));
const rev = reverseList(list);
console.log("Reversed:", toArray(rev));`,
            expectedOutput: 'Original: [10,20,30,40,50]\nMiddle value: 30\nReversed: [50,40,30,20,10]',
          },
        ],
      },
      {
        number: 5,
        id: 'sec-e-variants',
        title: 'E. Variants, Memory Trade-Offs & Real-World Applications',
        content:
          'Beyond singly linked chains, Doubly Linked Lists, Circular Linked Lists, and Sentinel Headers power real operating systems, caches, and text editors.',
        paragraphs: [
          '1. Doubly Linked List: Every node carries BOTH `prev` and `next` pointers. This costs one extra pointer per node, yet unlocks O(1) deletion of ANY node when you already hold a direct pointer to it—without scanning from `head` to find the predecessor! That exact property powers an LRU (Least Recently Used) Cache: a Hash Map gives O(1) lookup by key to the node, and the Doubly Linked List moves that node to the front or evicts the tail in O(1) time. Browser back/forward history and undo/redo chains also model cleanly with `prev`/`next` pointers.',
          '2. Circular Linked List: The tail node’s `next` points back to `head` instead of `null`. Operating system round-robin CPU schedulers and multiplayer turn loops use circular chains so advancing `curr = curr.next` wraps around effortlessly without boundary resets.',
          '3. Real-World Cache Locality Trade-Off: In modern CPUs, contiguous arrays (`std::vector`, Python `list`, JS `Array`) often outperform linked lists in raw wall-clock speed even for moderate middle insertions, because sequential memory fits inside L1/L2 CPU cache lines while heap-allocated linked list nodes scatter across RAM causing cache misses. Therefore, choose linked lists deliberately when you need stable node pointers, O(1) splice/LRU eviction, or lock-free queues—and prefer dynamic arrays as your default linear container.',
        ],
      },
      {
        number: 6,
        id: 'sec-f-mistakes',
        title: 'F. Common Mistakes & Pointer Hygiene',
        content:
          'Pointer manipulation bugs almost always stem from losing references, skipping null checks, or forgetting head-update edge cases.',
        paragraphs: [
          '1. Losing the Rest of the Chain: Writing `curr.next = prev` BEFORE saving `nextTemp = curr.next` orphans the remainder of the list forever. Always draw the boxes on paper and save outgoing pointers before mutating `.next`.',
          '2. Dereferencing `null`: Checking `while (fast.next)` without `while (fast && fast.next)` throws a runtime crash (`Cannot read properties of null`) whenever `fast` lands on `null` in even-length lists.',
          '3. Ignoring Single-Node or Empty (`head === null`) Lists: Deleting the first node of a list requires updating `head` itself, whereas deleting node 3 only updates node 2. Always allocate a temporary `dummy` sentinel node (`const dummy = new Node(0, head)`) when deleting, partitioning, or merging lists—and return `dummy.next` at the end. That single habit eliminates 90% of head-edge-case bugs!',
          '4. Off-by-One Cycles in Traversal: Stopping at `while (curr)` visits every node including the tail (ending with `curr === null`), whereas stopping at `while (curr.next)` stops ON the tail node (needed when appending to the tail without a tail pointer).',
        ],
      },
      {
        number: 7,
        id: 'sec-g-exercises',
        title: 'G. Practice Exercises & Step-by-Step Solutions',
        content: 'Practice these three classic linked-list interview and exam exercises.',
        exercises: [
          {
            level: 'Basic',
            prompt: 'Write `lengthOf(head)` to count the number of nodes in a singly linked list in O(n) time and O(1) space.',
            hint: 'Initialize `count = 0`, loop `while (curr) { count++; curr = curr.next; }`.',
            solution:
              'function lengthOf(head) {\n  let count = 0;\n  let curr = head;\n  while (curr) {\n    count++;\n    curr = curr.next;\n  }\n  return count;\n}',
          },
          {
            level: 'Intermediate',
            prompt: 'Using a `dummy` sentinel node, write `removeValue(head, target)` removing all nodes equal to `target`.',
            hint: 'Keep `prev = dummy`, advance `curr = curr.next`; if `curr.value === target`, set `prev.next = curr.next`.',
            solution:
              'function removeValue(head, target) {\n  const dummy = new Node(0, head);\n  let prev = dummy;\n  let curr = head;\n  while (curr) {\n    if (curr.value === target) prev.next = curr.next;\n    else prev = curr;\n    curr = curr.next;\n  }\n  return dummy.next;\n}',
          },
          {
            level: 'Advanced',
            prompt: 'Write `hasCycle(head)` using Floyd’s Tortoise & Hare pointers in O(n) time and O(1) space.',
            hint: 'Move `slow` by 1 step and `fast` by 2 steps; if `slow === fast`, a cycle exists.',
            solution:
              'function hasCycle(head) {\n  let slow = head, fast = head;\n  while (fast && fast.next) {\n    slow = slow.next;\n    fast = fast.next.next;\n    if (slow === fast) return true;\n  }\n  return false;\n}',
          },
        ],
      },
      {
        number: 8,
        id: 'sec-h-revision',
        title: 'H. Revision Summary & Next Steps',
        content:
          'Linked lists excel at O(1) head/tail insertions and O(1) known-node deletions (when doubly linked), while arrays dominate indexed lookups and cache speed. Master three patterns: dummy sentinel nodes, 3-pointer reversal, and fast/slow pointers.',
        paragraphs: [
          'Next Steps: Combine linked-list pointers with stacks, queues, and binary trees in Track 7.',
        ],
      },
    ],
  },
];
