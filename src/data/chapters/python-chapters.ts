import type { LessonData } from '@/lib/types';

export const PYTHON_TEXTBOOK_CHAPTERS: LessonData[] = [
  {
    slug: 'python-functions',
    skillSlug: 'python-foundations',
    chapterGroup: 'Functions & Functional Design',
    title: 'Python Functions: Arguments, Scope, Recursion, Closures & Generators',
    levelNumber: 2,
    levelLabel: 'Level 2 — Core Programming Foundations',
    orderInLevel: 1,
    estimatedMinutes: 35,
    status: 'published',
    isFullTextbookChapter: true,
    aiGenerated: false,
    humanReviewedBy: 'LEARN BY PNX Curriculum Board',
    humanReviewedAt: '2026-12-08',
    learningObjectives: [
      'Define reusable functions cleanly with parameters, type hints, docstrings, and explicit return values.',
      'Distinguish positional arguments, keyword arguments, default values, *args, and **kwargs without ambiguity.',
      'Trace variable resolution using Python’s LEGB (Local, Enclosing, Global, Built-in) scope rule.',
      'Write safe recursive functions with clear base cases, anonymous lambda expressions, closures, and lazy generators.',
    ],
    prerequisitesList: [
      { title: 'Variables, Types & Operators', href: '/paths/python-foundations' },
      { title: 'Conditionals & Loops', href: '/paths/python-foundations' },
    ],
    referencesList: [
      'Python 3 Official Documentation — Defining Functions & More on Defining Functions (docs.python.org/3/tutorial/controlflow.html)',
      'PEP 570 — Python Positional-Only Parameters & PEP 3102 — Keyword-Only Arguments',
    ],
    relatedLessons: [
      { title: 'Python Decorators & Higher-Order Functions', href: '/learn/python-foundations/python-decorators' },
      { title: 'Data Structures: Linked Lists', href: '/learn/data-structures-algorithms/linked-lists' },
    ],
    summary:
      'Complete textbook chapter covering how Python functions encapsulate behavior, pass positional and keyword arguments, resolve LEGB scope, recurse safely, and power closures and generators.',
    sections: [
      {
        number: 1,
        id: 'sec-a-intro',
        title: 'A. Introduction — Why Functions Exist',
        content:
          'A function is a named, self-contained unit of computation that accepts zero or more inputs, executes a well-defined sequence of statements, and optionally returns an output value to the caller.',
        paragraphs: [
          'Imagine writing a school grading script where you must compute percentages, apply rounding rules, and assign letter grades for fifty students. Without functions, you would copy and paste the exact same ten lines of calculation fifty times. If the passing threshold changed from 35% to 40%, you would have to hunt down and edit all fifty copies, almost certainly missing one and introducing a silent inconsistency.',
          'Functions were invented to eliminate that fragility. By giving a block of logic a clear name—such as calculate_grade(score, total)—you write, test, and document the rule in exactly one place. Everywhere else in your program simply calls that name with fresh inputs. Beyond avoiding repetition, functions let you break an intimidating problem into small, independent building blocks whose names read like plain English.',
          'In Python, functions are also first-class objects. That means a function is not merely static syntax locked inside a file; at runtime it is an object in memory just like an integer or a string. You can assign a function to a variable, store functions inside a list or dictionary, pass a function into another function as an argument, and return a newly constructed function from inside another function. That single design decision underpins Python callbacks, decorators, pytest fixtures, FastAPI route handlers, and functional data pipelines.',
        ],
      },
      {
        number: 2,
        id: 'sec-b-prereq',
        title: 'B. Prerequisites & Essential Terminology',
        content:
          'Before diving into advanced argument mechanics and closures, make sure you are comfortable with Python variables, basic data types (int, float, str, bool, list, dict), if/else conditionals, and for/while loops.',
        paragraphs: [
          'Two vocabulary distinctions prevent major confusion later. First, a parameter is the placeholder variable name listed inside the function definition parentheses—for example, rate in def compute_tax(amount, rate):. An argument is the concrete value passed by the caller when invoking the function—for example, 0.18 in compute_tax(500, 0.18).',
          'Second, printing a value to the screen with print() is completely different from returning a value with return. Printing displays text to a human watching the terminal and leaves the caller with None. Returning hands an actual Python object back to the calling expression so it can be stored in a variable, tested in an assertion, or fed into the next calculation.',
        ],
      },
      {
        number: 3,
        id: 'sec-c-fundamentals',
        title: 'C. Fundamentals: Defining, Calling & Returning',
        content:
          'Python defines a function using the def keyword, followed by an identifier in snake_case, parentheses enclosing optional parameters, and a colon introducing an indented body.',
        paragraphs: [
          'When Python executes a def statement, it does NOT run the body immediately. Instead, Python compiles the body into a code object, wraps it in a function object, and binds that object to the function name in the current scope. The body runs only when you invoke the function using parentheses: function_name(arg1, arg2).',
          'Every Python function always returns something. If execution reaches a return expr statement, the function stops immediately and hands back the evaluated value of expr. If execution falls off the end of the function body without hitting return, or hits a bare return with no expression, Python automatically returns the singleton object None. You can also return multiple values separated by commas—for example, return min_val, max_val—which Python packages cleanly into a tuple that callers can unpack.',
        ],
        codeBlocks: [
          {
            title: 'Anatomy of a Clean Function with Multiple Return Values',
            language: 'python',
            runnable: true,
            code: `def summarize_scores(scores: list[int]) -> tuple[int, int, float]:
    """Return (minimum, maximum, average) for a non-empty list of scores."""
    if not scores:
        raise ValueError("scores list cannot be empty")
    low = min(scores)
    high = max(scores)
    avg = round(sum(scores) / len(scores), 2)
    return low, high, avg

lo, hi, mean = summarize_scores([72, 88, 95, 64])
print(f"Min={lo}, Max={hi}, Mean={mean}")`,
            expectedOutput: 'Min=64, Max=95, Mean=79.75',
          },
        ],
      },
      {
        number: 4,
        id: 'sec-d-arguments',
        title: 'D. Detailed Conceptual Explanation: Positional, Keyword, *args, **kwargs & Scope',
        content:
          'Python supports five flexible ways to bind arguments to parameters, along with strict call-order rules and lexical LEGB scope lookup.',
        paragraphs: [
          '1. Positional Arguments: Matched strictly by left-to-right position. In create_user("Asha", "Hyderabad"), the first string binds to the first parameter and the second to the second. Swapping their order silently corrupts the meaning.',
          '2. Keyword Arguments: Matched explicitly by parameter name using key=value syntax, such as create_user(city="Hyderabad", name="Asha"). Keyword arguments make long call sites self-documenting, eliminate order errors, and allow you to skip optional parameters in the middle while overriding one near the end. One rigid rule governs every call: all positional arguments MUST appear before any keyword argument.',
          '3. Default Parameter Values: Assigning def greet(name, greeting="Hello"): lets callers omit greeting and fall back to "Hello". Crucial warning: Python evaluates default expressions ONCE when def runs—never per call. Therefore, NEVER use a mutable object like [] or {} as a default value; use None and create a fresh list inside the body.',
          '4. Variadic *args and **kwargs: Prefixing a parameter with a single asterisk (*args) collects any extra positional arguments into a tuple. Prefixing with a double asterisk (**kwargs) collects any extra keyword arguments into a dictionary. They allow wrapper functions, logging decorators, and flexible APIs to forward arbitrary arguments cleanly.',
          '5. Positional-Only (/) and Keyword-Only (*) Markers: Placing / in a parameter list (e.g., def pow_mod(base, exp, /, mod=None):) forbids callers from passing base or exp by keyword. Placing * (or *args) forces every parameter after it to be passed as a keyword argument (e.g., def export_csv(rows, *, include_header=True):), preventing accidental boolean bugs at call sites.',
          '6. Variable Scope & LEGB Rule: When Python reads a variable name inside a function, it searches four scopes in strict order: Local (defined inside the current function) -> Enclosing (defined in outer nested functions) -> Global (top-level module scope) -> Built-in (len, sum, ValueError). Rebinding an outer variable inside a function creates a brand-new local variable unless you declare nonlocal (for enclosing) or global (for module scope, best avoided).',
        ],
        tables: [
          {
            caption: 'Comparison of Python Parameter Kinds',
            headers: ['Syntax', 'Name', 'How Caller Passes It', 'Primary Use Case'],
            rows: [
              ['x', 'Positional or Keyword', 'fn(10) or fn(x=10)', 'Standard required arguments'],
              ['x=5', 'Default Parameter', 'fn() or fn(10) or fn(x=10)', 'Optional settings with safe defaults'],
              ['a, /', 'Positional-Only (PEP 570)', 'fn(10) only', 'Math/built-in APIs where param name should not lock callers'],
              ['*, flag=True', 'Keyword-Only (PEP 3102)', 'fn(flag=False) only', 'Boolean flags & clarity at call sites'],
              ['*args', 'Var-Positional Tuple', 'fn(1, 2, 3)', 'Accepting arbitrary positional items'],
              ['**kwargs', 'Var-Keyword Dict', 'fn(a=1, b=2)', 'Forwarding options & config dictionaries'],
            ],
          },
        ],
      },
      {
        number: 5,
        id: 'sec-e-diagrams',
        title: 'E. Visual Execution & LEGB Scope Diagram',
        content:
          'Every function call pushes a fresh stack frame onto Python’s call stack and resolves identifiers outward along the LEGB chain.',
        mermaidDiagram: `flowchart TD
  B["Built-in Scope (len, print, int)"]
  G["Global Module Scope (TAX_RATE = 0.18)"]
  E["Enclosing Function Scope (discount = 0.10)"]
  L["Local Function Scope (price = 500)"]
  L -->|"Not found locally?"| E
  E -->|"Not in enclosing?"| G
  G -->|"Not in module?"| B`,
        diagramExplanation:
          'Diagram Explanation: When the innermost function references a name like price, Python finds it immediately in the Local frame and stops searching. If it references discount, Python steps outward one ring to the Enclosing function’s cell variable. Only if absent in both does lookup check the Global module dictionary and finally Built-ins. Each call gets its own independent Local frame, which is why recursive calls do not overwrite each other’s local variables.',
      },
      {
        number: 6,
        id: 'sec-f-worked',
        title: 'F. Worked Examples: Keyword Arguments, Recursion, Lambdas, Closures & Generators',
        content:
          'Trace these four progressive examples carefully—from keyword argument calls and recursive base cases to closures and memory-efficient generators.',
        paragraphs: [
          'Example 1 (Keyword Arguments & Safe Defaults): Notice how forcing keyword-only flags with * guarantees callers never pass confusing bare booleans like send_invoice(104, True, False).',
          'Example 2 (Recursion): A recursive function calls itself on a strictly smaller subproblem until reaching a base case that returns directly without recursing. Without a reachable base case, Python raises RecursionError after reaching sys.getrecursionlimit() (typically 1000 frames).',
          'Example 3 (Lambda & Closures): A lambda creates a single-expression anonymous function, ideal as a short sort key. A closure occurs when an inner function remembers variables from its enclosing function even after the outer function has finished returning.',
          'Example 4 (Generators with yield): Replacing return with yield turns a function into a generator factory. Calling it returns a lazy iterator that produces one item at a time, pausing its stack frame between next() calls and consuming O(1) memory even over millions of rows.',
        ],
        codeBlocks: [
          {
            title: 'Worked Examples: Keyword-Only Args, Recursion, Closures & Generators',
            language: 'python',
            runnable: true,
            code: `# 1. Keyword-only parameter enforcement
def format_invoice(amount: float, *, currency: str = "INR", tax_pct: float = 18.0) -> str:
    total = round(amount * (1 + tax_pct / 100), 2)
    return f"{currency} {total:.2f}"

print(format_invoice(1000, tax_pct=12.0))

# 2. Safe Recursion (Factorial)
def factorial(n: int) -> int:
    if n < 0:
        raise ValueError("n must be non-negative")
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print("5! =", factorial(5))

# 3. Closure + Lambda
def make_multiplier(factor: int):
    return lambda x: x * factor

triple = make_multiplier(3)
print("triple(7) =", triple(7))

# 4. Generator (Fibonacci stream in O(1) memory)
def fib_stream(limit: int):
    a, b = 0, 1
    for _ in range(limit):
        yield a
        a, b = b, a + b

print("First 6 Fibs:", list(fib_stream(6)))`,
            expectedOutput: 'INR 1120.00\n5! = 120\ntriple(7) = 21\nFirst 6 Fibs: [0, 1, 1, 2, 3, 5]',
          },
        ],
      },
      {
        number: 7,
        id: 'sec-g-applications',
        title: 'G. Practical Applications in Real Software',
        content:
          'In production codebases, functions are rarely isolated toy scripts; they form clean service boundaries, streaming ETL pipelines, and custom sorting/filtering callbacks.',
        paragraphs: [
          'Web APIs such as FastAPI inspect your function signature—parameter names, default values, and type hints—to automatically validate incoming HTTP query parameters and generate OpenAPI documentation. Data engineering pipelines use generator functions (yield) to stream 10 GB log files line by line inside containers with only 256 MB of RAM. And closures power stateful retry handlers, rate limiters, and memoized calculators without needing boilerplate classes.',
        ],
      },
      {
        number: 8,
        id: 'sec-h-advanced',
        title: 'H. Advanced Concepts: Late Binding Closures, functools.partial & Tail Recursion Limits',
        content:
          'Professional Python developers watch closely for closure late-binding traps, parameter forwarding, and stack limits.',
        paragraphs: [
          'First, Python closures capture variables by reference (cell), NOT by value at loop time. If you build [lambda x: x + i for i in range(3)], every lambda looks up the final value i == 2 when called! To bind the current iteration’s value eagerly, capture it as a default argument: lambda x, i=i: x + i.',
          'Second, Python intentionally does NOT perform tail-call optimization because preserving full stack tracebacks makes debugging vastly clearer. For deep recursive structures like 50,000-node linked lists or trees, convert recursion to an explicit stack/while loop.',
          'Third, functools.partial(func, fixed_arg) lets you freeze selected positional or keyword arguments cleanly without writing noisy lambda wrappers.',
        ],
      },
      {
        number: 9,
        id: 'sec-i-mistakes',
        title: 'I. Common Mistakes & How to Fix Them',
        content:
          'Three classic mistakes trip up almost every Python learner—learn to spot them in seconds.',
        paragraphs: [
          'Mistake 1 — Mutable Default Arguments: Writing def add_tag(tag, tags=[]): shares the SAME list across every call that omits tags. Fix: def add_tag(tag, tags=None): tags = [] if tags is None else tags.',
          'Mistake 2 — Placing Positional Arguments After Keyword Arguments: Calling fn(a=1, 2) raises SyntaxError: positional argument follows keyword argument. Fix: Keep positional arguments first, or pass both as keywords.',
          'Mistake 3 — Forgetting return (Returning None Accidentally): Calling result = my_sort(items) when my_sort prints instead of returning assigns None to result, causing TypeError later.',
        ],
      },
      {
        number: 10,
        id: 'sec-j-exercises',
        title: 'J. Practice Exercises (Basic to Expert)',
        content: 'Solve these four exercises before inspecting the step-by-step solutions below.',
        exercises: [
          {
            level: 'Basic',
            prompt:
              'Write a function `calculate_discount(price, discount_pct=10)` that returns the final price rounded to 2 decimal places, and call it using a keyword argument for `discount_pct=25`.',
            hint: 'Multiply price by (1 - discount_pct / 100) and wrap with round(..., 2).',
            solution:
              'def calculate_discount(price: float, discount_pct: float = 10.0) -> float:\n    return round(price * (1 - discount_pct / 100), 2)\n\nprint(calculate_discount(400, discount_pct=25))  # Output: 300.0',
          },
          {
            level: 'Intermediate',
            prompt:
              'Fix the mutable default bug in `def append_log(entry, history=[]): history.append(entry); return history` without modifying any caller code.',
            hint: 'Set default to `None` and initialize a new list inside the function if `history is None`.',
            solution:
              'def append_log(entry: str, history: list[str] | None = None) -> list[str]:\n    if history is None:\n        history = []\n    history.append(entry)\n    return history\n# Each call without `history` now receives an independent list.',
          },
          {
            level: 'Advanced',
            prompt:
              'Write a closure `make_rate_limiter(max_calls)` that returns a function `allow()` returning `True` for the first `max_calls` invocations and `False` thereafter.',
            hint: 'Store a `count = 0` variable in the enclosing scope and mutate it inside `allow()` using `nonlocal count`.',
            solution:
              'def make_rate_limiter(max_calls: int):\n    count = 0\n    def allow() -> bool:\n        nonlocal count\n        if count < max_calls:\n            count += 1\n            return True\n        return False\n    return allow',
          },
          {
            level: 'Expert',
            prompt:
              'Write a generator `chunked(iterable, size)` that yields lists of length `size` (with the final chunk possibly shorter) without loading an entire large iterator into memory at once.',
            hint: 'Iterate element by element, appending to a buffer list, and `yield buffer` whenever `len(buffer) == size`.',
            solution:
              'def chunked(iterable, size: int):\n    if size <= 0:\n        raise ValueError("size must be positive")\n    buf = []\n    for item in iterable:\n        buf.append(item)\n        if len(buf) == size:\n            yield buf\n            buf = []\n    if buf:\n        yield buf',
          },
        ],
      },
      {
        number: 11,
        id: 'sec-l-revision',
        title: 'K. Revision Summary & Next Steps',
        content:
          'Key takeaways: Functions package behavior cleanly; keyword arguments prevent order bugs; never use mutable defaults; LEGB governs name lookup; closures capture enclosing state; and generators stream large sequences lazily.',
        paragraphs: [
          'Revision Checklist: (1) Can you explain why default=[] is dangerous? (2) Can you trace LEGB lookup when a local variable shadows a global one? (3) Do you know when to prefer a generator over returning a full list? Next, advance to Python Decorators to see how closures and *args/**kwargs combine to wrap functions cleanly.',
        ],
      },
    ],
  },
  {
    slug: 'python-decorators',
    skillSlug: 'python-foundations',
    chapterGroup: 'Functions & Functional Design',
    title: 'Python Decorators: Higher-Order Wrappers, functools.wraps & Real Patterns',
    levelNumber: 5,
    levelLabel: 'Level 5 — Upper Intermediate Python',
    orderInLevel: 2,
    estimatedMinutes: 30,
    status: 'published',
    isFullTextbookChapter: true,
    aiGenerated: false,
    humanReviewedBy: 'LEARN BY PNX Curriculum Board',
    humanReviewedAt: '2026-12-08',
    learningObjectives: [
      'Understand the @decorator syntax as pure syntactic sugar over passing a function to a higher-order wrapper.',
      'Preserve original function metadata (__name__, __doc__) with @functools.wraps.',
      'Build parameterized decorators (three-level nested functions) and trace stacked decorator execution order.',
      'Apply decorators cleanly for timing, caching, input validation, retry logic, and access control.',
    ],
    prerequisitesList: [
      { title: 'Python Functions, Closures & *args/**kwargs', href: '/learn/python-foundations/python-functions' },
    ],
    referencesList: [
      'PEP 318 — Decorators for Functions and Methods',
      'Python Standard Library — functools.wraps & functools.lru_cache',
    ],
    relatedLessons: [
      { title: 'Python Functions & Scope', href: '/learn/python-foundations/python-functions' },
    ],
    summary:
      'Master Python decorators from first principles: closures wrapping arbitrary *args/**kwargs, metadata preservation with functools.wraps, parameterized decorators, and production patterns.',
    sections: [
      {
        number: 1,
        id: 'sec-a-intro',
        title: 'A. Introduction — Separation of Concerns Without Code Duplication',
        content:
          'A Python decorator is a callable that takes a function (or class), wraps or enhances its behavior without modifying its source code, and returns a new callable.',
        paragraphs: [
          'Suppose your backend has twenty API handler functions, and every single one needs execution timing logs, authentication checks, or automatic retry on transient network timeouts. If you paste timing and auth boilerplate inside all twenty functions, your business logic gets buried under repetitive plumbing.',
          'Decorators solve cross-cutting concerns cleanly. Instead of modifying the interior of twenty functions, you write a single reusable wrapper—say @require_auth or @measure_time—and place that single line directly above each function definition. Frameworks like Flask (@app.route), FastAPI (@router.get), Pytest (@pytest.mark.parametrize), and Python’s own standard library (@dataclass, @functools.lru_cache, @property) rely heavily on decorators.',
        ],
      },
      {
        number: 2,
        id: 'sec-b-prereq',
        title: 'B. Prerequisites',
        content:
          'Decorators combine three foundational Python ideas: (1) functions are first-class objects you can pass and return, (2) closures remember variables from an enclosing scope, and (3) *args and **kwargs let a wrapper accept any signature.',
        paragraphs: [
          'If any of those three ideas feels hazy, review the Python Functions chapter first—once closures and *args/**kwargs click, decorators stop feeling like magic and become completely transparent.',
        ],
      },
      {
        number: 3,
        id: 'sec-c-fundamentals',
        title: 'C. Fundamentals: What @decorator Actually Does',
        content:
          'Writing `@my_decorator` directly above `def target(): ...` is 100% equivalent to defining `target` and then immediately executing `target = my_decorator(target)`.',
        paragraphs: [
          'There is no hidden compiler trick. When Python reads @my_decorator followed by def add(a, b):, Python first creates the original function object add, then calls my_decorator(add), and finally rebinds the name add to whatever object my_decorator returned.',
          'Inside my_decorator(func), you define an inner wrapper(*args, **kwargs) function that can run setup code BEFORE calling func(*args, **kwargs), capture the return value, run teardown or logging code AFTER, and return that result to the caller.',
        ],
        codeBlocks: [
          {
            title: 'Basic Timing Decorator with @functools.wraps',
            language: 'python',
            runnable: true,
            code: `import functools
import time

def log_timing(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed_ms = (time.perf_counter() - start) * 1000
        print(f"[TIMING] {func.__name__} took {elapsed_ms:.3f} ms")
        return result
    return wrapper

@log_timing
def sum_squares(n: int) -> int:
    """Compute sum of squares from 1..n."""
    return sum(i * i for i in range(1, n + 1))

print("Result:", sum_squares(5000))
print("Preserved name:", sum_squares.__name__)`,
            expectedOutput: '[TIMING] sum_squares took ... ms\nResult: 41679167500\nPreserved name: sum_squares',
          },
        ],
      },
      {
        number: 4,
        id: 'sec-d-diagrams',
        title: 'D. Diagram: Call Flow Through a Stacked Decorator Chain',
        content:
          'When multiple decorators are stacked above one function, they wrap from bottom to top at definition time, and execute from top to bottom when called.',
        mermaidDiagram: `flowchart LR
  C["Caller calls fn()"] --> W1["Outer Wrapper (@require_auth)"]
  W1 -->|"Authorized"| W2["Inner Wrapper (@log_timing)"]
  W2 --> F["Original Function fn()"]
  F -->|"Returns value"| W2
  W2 -->|"Logs ms & returns"| W1
  W1 -->|"Final output"| C`,
        diagramExplanation:
          'Diagram Explanation: Suppose @require_auth sits above @log_timing above def fn():. Python evaluates log_timing(fn) first, and passes that wrapped result into require_auth(...). Therefore, at call time the caller enters require_auth’s wrapper first; if authentication fails, log_timing and fn never even execute!',
      },
      {
        number: 5,
        id: 'sec-e-advanced',
        title: 'E. Parameterized Decorators (3-Level Nesting), Class Decorators & Built-in Decorators',
        content:
          'To pass configuration arguments into a decorator—like @retry(max_attempts=3)—you write a decorator factory: an outer function taking max_attempts that returns the actual decorator.',
        paragraphs: [
          'Counting the levels cleanly prevents confusion: Level 1 (outermost) is the factory retry(max_attempts=3), which runs once at decoration time and returns Level 2 (decorator(func)). Level 2 receives func and returns Level 3 (wrapper(*args, **kwargs)), which runs every time the decorated function is called.',
          'Before writing custom caching or getters, check Python’s built-in decorators: @functools.lru_cache(maxsize=128) or @functools.cache memoizes pure functions at C speed; @property turns a method into a computed attribute with validation; @staticmethod and @classmethod organize class helpers cleanly; and @dataclasses.dataclass auto-generates __init__, __repr__, and __eq__.',
          'You can also decorate classes or implement a decorator AS a class using __init__(self, func) and __call__(self, *args, **kwargs). Class-based decorators are especially clean when your wrapper tracks structured metrics such as total call counts, cache hit/miss ratios, or rolling latency averages across invocations.',
        ],
        codeBlocks: [
          {
            title: 'Parameterized Decorator: @retry(max_attempts=3)',
            language: 'python',
            runnable: true,
            code: `import functools

def retry(max_attempts: int = 3):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            last_error = None
            for attempt in range(1, max_attempts + 1):
                try:
                    return func(*args, **kwargs)
                except RuntimeError as exc:
                    last_error = exc
                    print(f"Attempt {attempt} failed: {exc}")
            raise last_error
        return wrapper
    return decorator

calls = {"n": 0}

@retry(max_attempts=3)
def flaky_fetch():
    calls["n"] += 1
    if calls["n"] < 2:
        raise RuntimeError("temporary network glitch")
    return "200 OK"

print("Outcome:", flaky_fetch())`,
            expectedOutput: 'Attempt 1 failed: temporary network glitch\nOutcome: 200 OK',
          },
        ],
      },
      {
        number: 6,
        id: 'sec-f-applications',
        title: 'F. Real-World Industry Applications & Trade-Offs',
        content:
          'Decorators appear across web frameworks, test runners, data engineering tools, and authorization layers—understanding trade-offs keeps them maintainable.',
        paragraphs: [
          '1. Web Routing & Middleware: FastAPI (@app.get("/users")), Flask (@app.route), and Django (@login_required, @permission_required) attach HTTP paths, rate limits, and role checks cleanly above controller functions. A reader scanning a controller file sees both its authorization policy and its route contract at the top of the function without reading boilerplate inside.',
          '2. Caching & Memoization: Dynamic programming solutions and expensive database/API lookups gain huge speedups with @functools.lru_cache(maxsize=256). Remember the strict prerequisite: cached functions must receive hashable arguments (tuples/strings/ints, never unhashable lists or dicts) and should avoid time-dependent side effects unless you intentionally expire entries.',
          '3. Performance & Readability Trade-Off: Each decorator layer adds one thin Python function call overhead (nanoseconds, negligible for I/O or business logic, though worth avoiding inside tight million-iteration inner math loops). Never stack four or five opaque decorators that mutate arguments silently—debugging invisible argument transformations frustrates teams. Keep decorators focused on orthogonal cross-cutting behavior such as logging, timing, retries, or permission checks.',
        ],
      },
      {
        number: 7,
        id: 'sec-g-mistakes',
        title: 'G. Common Mistakes & Debugging Tips',
        content:
          'Avoid these four subtle decorator errors when writing production utilities.',
        paragraphs: [
          '1. Forgetting `return func(*args, **kwargs)` inside `wrapper`: Your wrapper runs the underlying function, discards its return value, and silently returns `None` to callers. Always capture `result = func(*args, **kwargs)` and `return result` unless the decorator intentionally replaces the return value.',
          '2. Omitting `@functools.wraps(func)`: Without it, `my_fn.__name__` becomes `"wrapper"` and `__doc__` becomes `None`, breaking Sphinx docs, FastAPI OpenAPI schema generation, pytest failure messages, and inspect.signature() introspection.',
          '3. Calling the decorator with parentheses when it expects none (or vice versa): `@log_timing` passes `func` directly, whereas `@retry(3)` invokes `retry(3)` first. If you write `@retry` without parentheses when `retry` expects `max_attempts`, Python passes the function object itself into `max_attempts` and crashes inside the wrapper.',
          '4. Putting heavy side effects at decoration time: Anything written inside `decorator(func)` outside `wrapper` executes immediately when Python imports the module, NOT when a user calls the decorated function! Database queries, network calls, and request timers belong strictly inside `wrapper`.',
        ],
      },
      {
        number: 8,
        id: 'sec-h-exercises',
        title: 'H. Practice Exercises & Step-by-Step Solutions',
        content: 'Test your grasp of decorator mechanics with these four progressive problems.',
        exercises: [
          {
            level: 'Basic',
            prompt:
              'Write a decorator `@announce` that prints `"Calling <func_name>"` before running the function and returns the function’s original return value.',
            hint: 'Use `@functools.wraps(func)` and `return func(*args, **kwargs)`.',
            solution:
              'import functools\n\ndef announce(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        print(f"Calling {func.__name__}")\n        return func(*args, **kwargs)\n    return wrapper',
          },
          {
            level: 'Intermediate',
            prompt:
              'Build a decorator `@require_positive` that checks all positional numeric arguments and raises `ValueError` if any is `<= 0`.',
            hint: 'Loop over `args` inside `wrapper` before invoking `func(*args, **kwargs)`.',
            solution:
              'import functools\n\ndef require_positive(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        for val in args:\n            if isinstance(val, (int, float)) and val <= 0:\n                raise ValueError(f"Expected positive number, got {val}")\n        return func(*args, **kwargs)\n    return wrapper',
          },
          {
            level: 'Advanced',
            prompt:
              'Write a parameterized decorator `@prefix_output(prefix)` that prepends `prefix` to the string returned by the wrapped function.',
            hint: 'Three levels: `prefix_output(prefix)` -> `decorator(func)` -> `wrapper(*args, **kwargs)`.',
            solution:
              'import functools\n\ndef prefix_output(prefix: str):\n    def decorator(func):\n        @functools.wraps(func)\n        def wrapper(*args, **kwargs):\n            return f"{prefix}{func(*args, **kwargs)}"\n        return wrapper\n    return decorator',
          },
          {
            level: 'Expert',
            prompt:
              'Build a `@count_calls` decorator that attaches a `.call_count` integer attribute to the wrapper function and increments it every time the decorated function executes.',
            hint: 'Assign `wrapper.call_count = 0` inside `count_calls(func)` before returning `wrapper`, then increment `wrapper.call_count += 1` on each invocation.',
            solution:
              'import functools\n\ndef count_calls(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        wrapper.call_count += 1\n        return func(*args, **kwargs)\n    wrapper.call_count = 0\n    return wrapper',
          },
        ],
      },
      {
        number: 9,
        id: 'sec-i-revision',
        title: 'I. Revision Summary & Next Steps',
        content:
          'Decorators wrap functions cleanly without altering their inner code. Always use `*args, **kwargs` and `@functools.wraps(func)`, return the inner result, keep runtime side effects inside `wrapper`, and remember that stacked decorators wrap bottom-up and execute top-down at call time.',
        paragraphs: [
          'Revision Questions: (1) Explain why `target = dec(target)` is identical to `@dec`. (2) What breaks if you forget `@functools.wraps`? (3) How many nested functions does a parameterized decorator require and when does each execute? Next Steps: Explore `contextlib.contextmanager`, `functools.singledispatch`, and FastAPI dependency injection.',
        ],
      },
    ],
  },
];
