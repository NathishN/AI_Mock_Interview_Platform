"""
mcq_questions_data.py
Contains all 90 scenario-based, application-oriented technical MCQs across 9 domains.
"""

MCQ_DATA_RAW = [
    # =========================================================================
    # TOPIC 1: COMPUTER NETWORKS (Q1 - Q10)
    # =========================================================================
    {
        "id": 1,
        "topic": "Computer Networks",
        "subtopic": "Transport Layer Protocols",
        "difficulty": "Intermediate",
        "scenario": "A financial brokerage is building a real-time live stock ticker that broadcasts market price updates every 10 milliseconds to 50,000 active traders. Occasional dropped packets are acceptable because the next quote will overwrite the previous one, but latency must remain under 15ms without retransmission delays.",
        "question": "Which transport protocol and delivery strategy is most suitable for this live ticker application?",
        "options": [
            {"id": "A", "text": "TCP with Nagle's algorithm enabled to maximize throughput efficiency."},
            {"id": "B", "text": "UDP Multicast with lightweight sequence numbers for ordering."},
            {"id": "C", "text": "Standard TCP with large receive window buffers to prevent congestion."},
            {"id": "D", "text": "HTTP/1.1 persistent polling with Keep-Alive headers."}
        ],
        "correctOption": "B",
        "explanation": "UDP Multicast avoids head-of-line blocking and eliminates retransmission delays (ACK/NACK round-trips). For live ticker quotes, freshness matters more than reliability because a dropped price update is immediately superseded by the next tick 10ms later. Nagle's algorithm (Option A) actually batches small packets causing latency spikes.",
        "keyTakeaway": "In low-latency streaming where newer data obsoletes older data, UDP without retransmission overhead is preferred over TCP.",
        "companies": ["Amazon", "Google", "Goldman Sachs", "Morgan Stanley"],
        "tags": ["tcp-udp", "latency", "real-time", "streaming"]
    },
    {
        "id": 2,
        "topic": "Computer Networks",
        "subtopic": "Network Security & TCP Handshake",
        "difficulty": "Advanced",
        "scenario": "During a flash-sale event, an e-commerce platform's load balancer is swamped with thousands of spoofed TCP SYN packets with unreachable source IPs. The server's TCP half-open connection backlog table is completely exhausted, causing legitimate users to experience connection timeouts.",
        "question": "Which kernel-level mechanism should the system engineers enable to mitigate this SYN Flood attack without allocating memory in the backlog table?",
        "options": [
            {"id": "A", "text": "Increase the TCP receive buffer size (SO_RCVBUF) to 64MB."},
            {"id": "B", "text": "Enable TCP SYN Cookies (syncookies) in the Linux kernel configuration."},
            {"id": "C", "text": "Disable TCP Keep-Alive to terminate idle connections sooner."},
            {"id": "D", "text": "Switch the web server to HTTP pipelining mode."}
        ],
        "correctOption": "B",
        "explanation": "SYN Cookies encode the client connection state directly into the initial sequence number (ISN) of the SYN-ACK packet using cryptographic hashing. The server does not allocate a socket or memory in the backlog queue until the client returns the final ACK with the valid encoded sequence number, neutralizing memory exhaustion.",
        "keyTakeaway": "SYN Cookies prevent SYN Flood Denial-of-Service attacks by deferring connection memory allocation until the handshake completes.",
        "companies": ["Cloudflare", "Microsoft", "Amazon", "Cognizant"],
        "tags": ["tcp-handshake", "syn-cookies", "dos-mitigation", "linux-kernel"]
    },
    {
        "id": 3,
        "topic": "Computer Networks",
        "subtopic": "DNS & Latency Optimization",
        "difficulty": "Intermediate",
        "scenario": "An enterprise is planning to migrate its production database cluster to a new data center IP address next Tuesday at 2:00 AM. Currently, the domain record `api.company.com` has a DNS Time-To-Live (TTL) configured as 86,400 seconds (24 hours).",
        "question": "What is the correct operational procedure to ensure seamless traffic cutover without users connecting to the decommissioned IP for hours after migration?",
        "options": [
            {"id": "A", "text": "Flush DNS cache on the authoritative name server 5 minutes before the cutover."},
            {"id": "B", "text": "Lower the TTL of the record to 60 seconds at least 24 hours prior to the migration date."},
            {"id": "C", "text": "Add a CNAME record pointing to localhost on the old servers."},
            {"id": "D", "text": "Change the DNS record type from A to AAAA immediately at 2:00 AM."}
        ],
        "correctOption": "B",
        "explanation": "Because recursive DNS resolvers worldwide have cached the existing record for up to 24 hours (86,400s), any IP change would take up to 24 hours to propagate. By reducing the TTL to 60 seconds at least 24 hours in advance, all intermediate resolver caches expire the old record before the migration starts, ensuring rapid cutover.",
        "keyTakeaway": "Always reduce DNS TTL well in advance of scheduled IP migrations to ensure global resolver caches expire before cutover.",
        "companies": ["Google", "Amazon", "Accenture", "TCS"],
        "tags": ["dns", "ttl", "migration", "caching"]
    },
    {
        "id": 4,
        "topic": "Computer Networks",
        "subtopic": "IP Addressing & Subnetting",
        "difficulty": "Intermediate",
        "scenario": "A DevOps architect needs to configure an AWS VPC subnet for a Kubernetes worker node pool that will host 200 microservice pods. AWS reserves 5 IP addresses per subnet (network, router, DNS, future use, broadcast). The company policy mandates at least 25% spare IP capacity for auto-scaling.",
        "question": "Which smallest CIDR subnet block satisfies these requirements?",
        "options": [
            {"id": "A", "text": "10.0.1.0/25 (Total: 128 IPs)"},
            {"id": "B", "text": "10.0.1.0/24 (Total: 256 IPs)"},
            {"id": "C", "text": "10.0.1.0/23 (Total: 512 IPs)"},
            {"id": "D", "text": "10.0.1.0/26 (Total: 64 IPs)"}
        ],
        "correctOption": "B",
        "explanation": "200 pods + 25% spare capacity (50 pods) = 250 required IPs. Adding the 5 cloud-reserved IPs yields 255 IPs needed. A /24 subnet provides 2^(32-24) = 256 IPs (256 - 5 = 251 usable IPs in AWS). A /25 only provides 128 IPs, which is insufficient.",
        "keyTakeaway": "Calculate CIDR capacity using 2^(32-prefix) and account for cloud provider reserved addresses (typically 5 per subnet).",
        "companies": ["Amazon", "Microsoft", "Payoda", "Infosys"],
        "tags": ["subnetting", "cidr", "cloud-networking", "kubernetes"]
    },
    {
        "id": 5,
        "topic": "Computer Networks",
        "subtopic": "Application Layer Protocols (HTTP/2 vs HTTP/3)",
        "difficulty": "Advanced",
        "scenario": "A mobile banking app users in rural areas report severe UI freezing during screen transitions. Network telemetry indicates 8% packet loss over cellular connections. The app uses HTTP/2 over TLS 1.3.",
        "question": "Why does packet loss cause head-of-line blocking in HTTP/2, and how does HTTP/3 (QUIC) resolve it?",
        "options": [
            {"id": "A", "text": "HTTP/2 multiplexes streams over a single TCP connection, so one lost TCP segment stalls all streams until retransmitted; HTTP/3 uses UDP-based QUIC where streams are independent."},
            {"id": "B", "text": "HTTP/2 does not support header compression; HTTP/3 uses GZIP compression to reduce packet count."},
            {"id": "C", "text": "HTTP/2 requires 5 round-trips for TLS; HTTP/3 disables encryption on mobile networks."},
            {"id": "D", "text": "HTTP/2 limits streams to 10 concurrent requests; HTTP/3 allows infinite TCP sockets."}
        ],
        "correctOption": "A",
        "explanation": "HTTP/2 achieves application-layer multiplexing over a single underlying TCP connection. If an IP packet drops, TCP pauses delivery of all subsequent bytes across all multiplexed streams until the missing segment is retransmitted. HTTP/3 runs on QUIC (over UDP), providing stream-level flow control so only the affected stream waits.",
        "keyTakeaway": "HTTP/2 experiences TCP-level Head-Of-Line (HOL) blocking under packet loss. HTTP/3 solves this by migrating streams to QUIC over UDP.",
        "companies": ["Google", "Meta", "Uber", "Freshworks"],
        "tags": ["http2", "http3", "quic", "head-of-line-blocking"]
    },
    {
        "id": 6,
        "topic": "Computer Networks",
        "subtopic": "VPC & Routing Architecture",
        "difficulty": "Intermediate",
        "scenario": "A backend microservice running on an internal private subnet (without public IP addresses) needs to send credit card verification requests to an external payment provider over HTTPS. Company security policy strictly forbids incoming connections from the public internet.",
        "question": "Which architecture pattern enables outbound internet access while preventing unsolicited inbound traffic?",
        "options": [
            {"id": "A", "text": "Assign public Elastic IPs directly to the private subnet instances."},
            {"id": "B", "text": "Route outbound traffic through a NAT Gateway located in a public subnet with an Internet Gateway."},
            {"id": "C", "text": "Attach an Internet Gateway directly to the private subnet route table with 0.0.0.0/0."},
            {"id": "D", "text": "Create an open Security Group rule allowing all inbound TCP traffic on port 443."}
        ],
        "correctOption": "B",
        "explanation": "A NAT (Network Address Translation) Gateway located in a public subnet translates private IP addresses to its own public IP for outbound requests, tracking connection state. It allows outbound requests and their corresponding responses, but rejects any unsolicited inbound connections initiated from the outside world.",
        "keyTakeaway": "NAT Gateways provide outbound-only internet connectivity for private backend workloads, satisfying isolation compliance.",
        "companies": ["Amazon", "Microsoft", "Capgemini", "Deloitte"],
        "tags": ["nat-gateway", "vpc-routing", "security", "cloud"]
    },
    {
        "id": 7,
        "topic": "Computer Networks",
        "subtopic": "TLS & Handshake Optimization",
        "difficulty": "Intermediate",
        "scenario": "A payments gateway API processes 50,000 HTTPS POST transactions per minute. Profiling reveals that CPU utilization is at 88% due to cryptographic asymmetric RSA/ECDHE handshakes initiated on every transaction.",
        "question": "Which HTTP and TLS feature should the client and server adopt to drastically reduce CPU overhead and handshake latency?",
        "options": [
            {"id": "A", "text": "HTTP Keep-Alive connection pooling combined with TLS Session Resumption (Session Tickets / 0-RTT in TLS 1.3)."},
            {"id": "B", "text": "Switch from HTTPS to HTTP with Base64 payload encoding."},
            {"id": "C", "text": "Increase the RSA private key size from 2048 bits to 8192 bits."},
            {"id": "D", "text": "Disable symmetric AES encryption and rely solely on Diffie-Hellman."}
        ],
        "correctOption": "A",
        "explanation": "Re-using existing TCP connections via HTTP Keep-Alive connection pools eliminates handshakes altogether for subsequent requests. When new connections must be established, TLS Session Resumption (via Session Tickets or TLS 1.3 0-RTT/1-RTT resumption) skips expensive asymmetric key generation, using pre-shared symmetric keys.",
        "keyTakeaway": "Connection reuse and TLS session resumption avoid full asymmetric handshakes, slashing server CPU usage and connection latency.",
        "companies": ["Stripe", "PayPal", "Amazon", "Payoda"],
        "tags": ["tls", "https", "session-resumption", "optimization"]
    },
    {
        "id": 8,
        "topic": "Computer Networks",
        "subtopic": "Load Balancing Algorithms",
        "difficulty": "Beginner",
        "scenario": "A modern stateless microservices web application is deployed across 10 identical backend instances behind an Application Load Balancer. All user authentication tokens are stateless JWTs carried in Authorization headers.",
        "question": "Which load balancing algorithm maximizes even server utilization without causing session stickiness bottlenecks?",
        "options": [
            {"id": "A", "text": "Source IP Affinity (Sticky Sessions)."},
            {"id": "B", "text": "Weighted Round-Robin or Least Outstanding Requests."},
            {"id": "C", "text": "Static DNS round-robin without health checks."},
            {"id": "D", "text": "Session Cookie pinning with 24-hour expiration."}
        ],
        "correctOption": "B",
        "explanation": "Because the architecture is stateless with JWT tokens, any server can handle any request. Least Outstanding Requests (or Weighted Round-Robin) routes incoming traffic dynamically to the instance currently doing the least work, avoiding uneven distribution caused by IP hashing or sticky sessions behind corporate NAT proxies.",
        "keyTakeaway": "Stateless services should avoid sticky sessions and use dynamic algorithms like Least Outstanding Requests for balanced load.",
        "companies": ["Amazon", "TCS", "Accenture", "Zoho"],
        "tags": ["load-balancing", "round-robin", "stateless", "architecture"]
    },
    {
        "id": 9,
        "topic": "Computer Networks",
        "subtopic": "MTU & Packet Fragmentation",
        "difficulty": "Advanced",
        "scenario": "Users connected via an IPsec corporate VPN report that pinging servers works fine, but file uploads and HTTPS web browsing repeatedly stall and time out. Wireshark captures show ICMP 'Destination Unreachable (Fragmentation Needed and DF set)' packets being dropped by intermediary routers.",
        "question": "What is the root cause of this failure and what is the proper network fix?",
        "options": [
            {"id": "A", "text": "VPN tunnel overhead exceeds the standard 1500-byte MTU, and Path MTU Discovery (PMTUD) black-holing is dropping packets with Don't Fragment (DF) set; resolve by configuring MSS clamping or lowering client MTU to ~1400."},
            {"id": "B", "text": "The VPN is using IPv4 instead of IPv6, which does not support packets larger than 512 bytes."},
            {"id": "C", "text": "TCP checksum offloading is corrupted by the router NIC."},
            {"id": "D", "text": "DNS query buffers are exceeding 53 bytes, causing DNS amplification."}
        ],
        "correctOption": "A",
        "explanation": "IPsec adds header encapsulation overhead (50-60 bytes). An application sending a standard 1500-byte packet with DF (Don't Fragment) bit set cannot fit into the 1500-byte physical MTU. If firewalls block ICMP Type 3 Code 4 (PMTUD Black Hole), the client never reduces packet size. Enabling TCP MSS Clamping on the router forces clients to negotiate smaller packet sizes.",
        "keyTakeaway": "Encapsulation tunnels (VPN, VXLAN, GRE) reduce available payload MTU; MSS Clamping prevents PMTUD black hole timeouts.",
        "companies": ["Cisco", "Juniper", "Microsoft", "IBM"],
        "tags": ["mtu", "vpn", "packet-fragmentation", "pmtud"]
    },
    {
        "id": 10,
        "topic": "Computer Networks",
        "subtopic": "TCP Congestion Control",
        "difficulty": "Intermediate",
        "scenario": "A live sports streaming platform notices that whenever 500,000 concurrent viewers join a match start simultaneously, video streams buffer in the first 3 seconds before stabilizing into HD 1080p quality.",
        "question": "Which phase of standard TCP congestion control causes this initial ramping delay?",
        "options": [
            {"id": "A", "text": "TCP Fast Retransmit."},
            {"id": "B", "text": "TCP Slow Start, where the Congestion Window (cwnd) starts at an initial small value and doubles exponentially per RTT."},
            {"id": "C", "text": "Selective Acknowledgment (SACK) negotiation."},
            {"id": "D", "text": "TCP FIN_WAIT_2 state timeout."}
        ],
        "correctOption": "B",
        "explanation": "TCP Slow Start prevents network overload by initializing the Congestion Window (cwnd) to a conservative value (e.g., 10 MSS) and doubling it each Round Trip Time until packet loss occurs or ssthresh is hit. Consequently, high-bitrate video streams must wait several RTT cycles to achieve full throughput.",
        "keyTakeaway": "TCP Slow Start exponentially probes network capacity, causing an initial ramp-up delay before reaching maximum bandwidth.",
        "companies": ["Netflix", "Amazon", "Google", "Hotstar"],
        "tags": ["tcp-congestion", "slow-start", "bandwidth", "video-streaming"]
    },

    # =========================================================================
    # TOPIC 2: OPERATING SYSTEMS (Q11 - Q20)
    # =========================================================================
    {
        "id": 11,
        "topic": "Operating Systems",
        "subtopic": "Concurrency & Deadlocks",
        "difficulty": "Intermediate",
        "scenario": "A core banking microservice executes transfers between two accounts using mutex locks. Thread 1 transfers $100 from Account A to Account B (acquiring Lock A then Lock B). Concurrently, Thread 2 transfers $50 from Account B to Account A (acquiring Lock B then Lock A). Under high load, both threads hang indefinitely.",
        "question": "Which of Coffman's four deadlock conditions is directly broken by enforcing a strict global ordering on lock acquisition (e.g., always lock account with smaller ID first)?",
        "options": [
            {"id": "A", "text": "Mutual Exclusion"},
            {"id": "B", "text": "Hold and Wait"},
            {"id": "C", "text": "No Preemption"},
            {"id": "D", "text": "Circular Wait"}
        ],
        "correctOption": "D",
        "explanation": "If all threads acquire locks in the exact same predefined canonical order (e.g., Lock min(ID1, ID2) before max(ID1, ID2)), a circular dependency cycle cannot form in the Resource Allocation Graph. Eliminating the Circular Wait condition guarantees deadlock freedom.",
        "keyTakeaway": "Deadlocks can be prevented by breaking the Circular Wait condition via strict global lock acquisition ordering.",
        "companies": ["Amazon", "Google", "Microsoft", "Zoho"],
        "tags": ["deadlock", "coffman-conditions", "concurrency", "mutex"]
    },
    {
        "id": 12,
        "topic": "Operating Systems",
        "subtopic": "Thread Pools & Context Switching",
        "difficulty": "Intermediate",
        "scenario": "A software engineer configures a backend web server thread pool with 5,000 worker threads on a 4-core CPU server to handle 5,000 concurrent client requests. Under benchmark load, CPU utilization spikes to 100%, but request throughput plummets by 70%. Profiling shows CPU spending 65% of time inside `kernel_context_switch`.",
        "question": "Why did throughput decrease despite 100% CPU utilization, and what is the engineering remedy?",
        "options": [
            {"id": "A", "text": "Thrashing caused by CPU cache invalidation, register saving/restoring, and scheduling queue contention across 5,000 threads; remedy by using asynchronous non-blocking I/O (event loop) with thread pool size proportional to core count."},
            {"id": "B", "text": "The CPU ran out of clock cycles; remedy by overclocking the host machine."},
            {"id": "C", "text": "Linux kernel disabled preemption; remedy by switching to cooperative multitasking."},
            {"id": "D", "text": "Memory bus saturation due to swap memory usage."}
        ],
        "correctOption": "A",
        "explanation": "When thousands of threads compete on 4 CPU cores, the OS spends more cycles switching thread execution contexts (saving CPU registers, flushing TLB, reloading execution stack, scheduler overhead) than executing application code. Modern high-concurrency systems (Node.js, Netty, Go, Nginx) use event-driven I/O with small thread pools (~number of CPU cores).",
        "keyTakeaway": "Excessive threads cause catastrophic context-switching overhead. Asynchronous non-blocking event loops scale better on multi-core systems.",
        "companies": ["Microsoft", "Amazon", "Uber", "Cognizant"],
        "tags": ["context-switch", "thread-pool", "multithreading", "performance"]
    },
    {
        "id": 13,
        "topic": "Operating Systems",
        "subtopic": "Virtual Memory & Thrashing",
        "difficulty": "Advanced",
        "scenario": "A production Linux data-processing node running multiple memory-intensive analytics batch jobs suddenly becomes completely unresponsive to SSH commands. The disk I/O activity LED is continuously on at 100%, and memory metrics report 99% usage with high page-in / page-out rates.",
        "question": "What OS condition is taking place, and what is the underlying mechanism according to the Working Set Model?",
        "options": [
            {"id": "A", "text": "Disk fragmentation; the hard drive needs defragmenting."},
            {"id": "B", "text": "Thrashing; the sum of the working set sizes of all active processes exceeds available physical RAM, causing the OS to spend virtually all time swapping pages between disk and RAM."},
            {"id": "C", "text": "A hardware CPU interrupt storm caused by a broken network card."},
            {"id": "D", "text": "TLB cache corruption requiring a cold reboot."}
        ],
        "correctOption": "B",
        "explanation": "Thrashing occurs when total memory demanded by active processes (their working sets) exceeds physical RAM. The OS continuously evicts pages to disk swap and immediately page-faults to bring them back. As page faults surge, the CPU waits on disk I/O, triggering the scheduler to load more processes, exacerbating the collapse.",
        "keyTakeaway": "Thrashing happens when processes spend more time paging than executing because working set demand exceeds physical RAM.",
        "companies": ["Google", "Amazon", "Microsoft", "TCS"],
        "tags": ["virtual-memory", "thrashing", "paging", "page-fault"]
    },
    {
        "id": 14,
        "topic": "Operating Systems",
        "subtopic": "Process Lifecycle & Zombie Processes",
        "difficulty": "Intermediate",
        "scenario": "A microservice daemon spawns child worker processes using `fork()`. Over three weeks of continuous execution, the command `ps aux | grep 'Z'` shows thousands of entries with `[worker] <defunct>`. Eventually, the system refuses to create any new processes with error `EAGAIN: Resource temporarily unavailable`.",
        "question": "What is a zombie (<defunct>) process and how should the parent daemon be fixed?",
        "options": [
            {"id": "A", "text": "A process consuming 100% CPU; kill it using `kill -9`."},
            {"id": "B", "text": "A terminated child process whose exit status has not been read by its parent via `wait()` or `waitpid()`, holding an entry in the OS Process Table; parent must call `waitpid()` or handle SIGCHLD signal."},
            {"id": "C", "text": "A process that lost its parent and was adopted by init/systemd."},
            {"id": "D", "text": "A thread with a memory leak in its execution stack."}
        ],
        "correctOption": "B",
        "explanation": "When a child process terminates, the OS frees its memory and resources, but retains its exit code and Process ID (PID) in the Process Table so the parent can inspect its termination status. If the parent fails to call `wait()`/`waitpid()`, the PID remains occupied. Eventually, the system runs out of available PIDs (PID exhaustion).",
        "keyTakeaway": "Zombie processes occupy slots in the process table; parent processes must reap children using wait/waitpid or handle SIGCHLD.",
        "companies": ["Red Hat", "Amazon", "Oracle", "IBM"],
        "tags": ["zombie-process", "fork-exec", "process-table", "signals"]
    },
    {
        "id": 15,
        "topic": "Operating Systems",
        "subtopic": "Real-Time Scheduling & Priority Inversion",
        "difficulty": "Advanced",
        "scenario": "In Mars Pathfinder (1997), a real-time system had three tasks: High Priority (information bus), Medium Priority (communications), and Low Priority (meteorological sensor). Low acquired a mutex to write sensor data. Before releasing, Medium preempted Low. High then woke up and tried to acquire the mutex held by Low, but blocked. Because Medium had higher priority than Low, Medium kept running, preventing Low from releasing the mutex, starving High.",
        "question": "What classic OS scheduling defect occurred, and what protocol resolves it?",
        "options": [
            {"id": "A", "text": "Deadlock; resolved by Banker's Algorithm."},
            {"id": "B", "text": "Priority Inversion; resolved by Priority Inheritance Protocol (elevating Low's priority to High's priority while holding the mutex)."},
            {"id": "C", "text": "Race Condition; resolved by Peterson's Algorithm."},
            {"id": "D", "text": "Convoy Effect; resolved by Shortest Job First scheduling."}
        ],
        "correctOption": "B",
        "explanation": "Priority Inversion occurs when an intermediate-priority task prevents a low-priority task from releasing a shared resource required by a high-priority task. The solution is Priority Inheritance Protocol: whenever a high-priority task blocks on a resource held by a low-priority task, the low-priority task temporarily inherits the high priority until it releases the resource.",
        "keyTakeaway": "Priority Inheritance prevents intermediate tasks from preempting lock-holding low-priority tasks when high-priority tasks are waiting.",
        "companies": ["NASA", "Google", "Apple", "Lockheed Martin"],
        "tags": ["priority-inversion", "real-time-os", "mutex", "priority-inheritance"]
    },
    {
        "id": 16,
        "topic": "Operating Systems",
        "subtopic": "CPU Cache Hierarchy & Locality of Reference",
        "difficulty": "Beginner",
        "scenario": "A software engineer benchmarks two implementations of traversing a 10,000 x 10,000 two-dimensional array of integers in C/C++.\nLoop A iterates row-by-row: `arr[i][j]`.\nLoop B iterates column-by-column: `arr[j][i]`.\nBenchmark results reveal Loop A executes 12 times faster than Loop B.",
        "question": "What OS and computer architecture principle accounts for this massive performance difference?",
        "options": [
            {"id": "A", "text": "Loop A takes advantage of spatial locality because C arrays are stored in row-major order, allowing hardware prefetching into CPU L1/L2 cache lines; Loop B causes cache line misses on every access."},
            {"id": "B", "text": "The CPU ALU can only add numbers in horizontal coordinates."},
            {"id": "C", "text": "Loop B causes virtual memory page table lock contention."},
            {"id": "D", "text": "C compilers automatically unroll Loop A but refuse to unroll Loop B."}
        ],
        "correctOption": "A",
        "explanation": "C and C++ allocate multidimensional arrays in Row-Major order in contiguous memory. When `arr[i][0]` is loaded, the hardware prefetcher loads the next 64 bytes (the CPU cache line), bringing `arr[i][1..15]` into L1 cache for instant O(1) access. Column-by-column access jumps by 40,000 bytes per element, causing an L1/L2 cache miss on every access.",
        "keyTakeaway": "Memory access patterns matching physical data layout (spatial locality) maximize CPU L1/L2 cache line hits, multiplying performance.",
        "companies": ["Intel", "NVIDIA", "Amazon", "Microsoft"],
        "tags": ["cache-locality", "cpu-cache", "spatial-locality", "performance"]
    },
    {
        "id": 17,
        "topic": "Operating Systems",
        "subtopic": "Synchronization Primitives",
        "difficulty": "Intermediate",
        "scenario": "A multi-threaded document editor allows hundreds of reader threads to simultaneously inspect document content, while occasional writer threads make edits. Using a standard exclusive Mutex, reader throughput drops dramatically because readers serialize behind each other.",
        "question": "Which synchronization primitive allows concurrent read access while ensuring exclusive write access?",
        "options": [
            {"id": "A", "text": "Binary Semaphore"},
            {"id": "B", "text": "Reader-Writer Lock (Shared-Exclusive Lock)"},
            {"id": "C", "text": "Spinlock"},
            {"id": "D", "text": "Barrier"}
        ],
        "correctOption": "B",
        "explanation": "A Reader-Writer Lock (e.g., `pthread_rwlock_t` in POSIX or `ReentrantReadWriteLock` in Java) allows unlimited simultaneous readers (shared lock) when no writer is active. When a writer requests the lock, it obtains exclusive access, blocking all readers and other writers until modification completes.",
        "keyTakeaway": "Use Reader-Writer locks for read-heavy, write-infrequent shared state to eliminate reader serialization bottlenecks.",
        "companies": ["Amazon", "Microsoft", "Zoho", "Accenture"],
        "tags": ["reader-writer-lock", "concurrency", "synchronization", "mutex"]
    },
    {
        "id": 18,
        "topic": "Operating Systems",
        "subtopic": "I/O Optimization & Zero-Copy",
        "difficulty": "Advanced",
        "scenario": "A high-performance file server reads static video files from disk and writes them to a network socket. Traditional implementation uses `read(file_fd, buf, len)` followed by `write(socket_fd, buf, len)`, requiring 4 context switches and 4 data copies between disk, kernel buffer, user space buffer, and socket buffer.",
        "question": "Which Linux system call enables 'Zero-Copy' data transfer directly between the disk page cache and the network interface card without passing through user space?",
        "options": [
            {"id": "A", "text": "`memcpy()`"},
            {"id": "B", "text": "`sendfile()` or `splice()`"},
            {"id": "C", "text": "`ioctl()`"},
            {"id": "D", "text": "`select()`"}
        ],
        "correctOption": "B",
        "explanation": "The `sendfile()` system call instructs the kernel to transfer data directly from page cache into network socket buffers via DMA (Direct Memory Access). This avoids copying data back-and-forth into user space memory buffers, cutting context switches in half and bypassing CPU memory bus saturation (used by Kafka, Nginx).",
        "keyTakeaway": "Zero-Copy via sendfile()/splice() streams data directly between kernel buffers via DMA, bypassing user-space copying.",
        "companies": ["Kafka (Apache)", "Netflix", "Google", "Amazon"],
        "tags": ["zero-copy", "sendfile", "dma", "performance"]
    },
    {
        "id": 19,
        "topic": "Operating Systems",
        "subtopic": "Disk Scheduling on Solid State Drives",
        "difficulty": "Intermediate",
        "scenario": "A cloud engineer is provisioning a high-performance database instance backed by NVMe SSD drives. The existing Linux disk I/O scheduler is configured to CFQ (Completely Fair Queuing) which sorts disk requests to minimize mechanical read-head movement.",
        "question": "Why is mechanical elevator disk scheduling inappropriate for NVMe SSDs, and which scheduler should be configured?",
        "options": [
            {"id": "A", "text": "SSDs have no mechanical moving heads; seeking latency is negligible. Sorting I/O requests adds CPU overhead. Configure `none` (No-Op) or `kyber` scheduler."},
            {"id": "B", "text": "SSDs cannot handle parallel read queues; configure elevator SCAN algorithm."},
            {"id": "C", "text": "SSDs require random track access delays to avoid burning flash cells."},
            {"id": "D", "text": "CFQ encrypts disk sectors, which corrupts NVMe controllers."}
        ],
        "correctOption": "A",
        "explanation": "Elevator algorithms (CFQ, Anticipatory, SCAN) were designed for spinning magnetic hard disks to minimize physical arm travel. Solid State Drives (SSDs) and NVMe drives have uniform random access latency and hundreds of parallel hardware queues. Sorting requests introduces unnecessary CPU processing and latency; `none` / `noop` passes requests directly to hardware.",
        "keyTakeaway": "For SSDs and NVMe storage, disable elevator scheduling (use `none`/`noop`) to eliminate unnecessary CPU sorting overhead.",
        "companies": ["AWS", "Azure", "Pure Storage", "Deloitte"],
        "tags": ["disk-scheduling", "ssd", "nvme", "linux-io"]
    },
    {
        "id": 20,
        "topic": "Operating Systems",
        "subtopic": "Atomic Operations & Lock-Free Programming",
        "difficulty": "Advanced",
        "scenario": "A metrics tracking daemon increments a global counter `total_requests` millions of times per second across 64 worker threads. Using a standard POSIX Mutex lock causes severe thread contention and 90% lock wait time.",
        "question": "Which CPU hardware primitive allows threads to update the counter safely without acquiring a kernel-level lock?",
        "options": [
            {"id": "A", "text": "Compare-And-Swap (CAS) / Atomic Fetch-And-Add instruction"},
            {"id": "B", "text": "Software Interrupt vector"},
            {"id": "C", "text": "Memory barrier without atomic variables"},
            {"id": "D", "text": "Condition Variable signal"}
        ],
        "correctOption": "A",
        "explanation": "Hardware atomic instructions like Compare-And-Swap (`lock cmpxchg` on x86) or Fetch-And-Add execute the read-modify-write cycle at the memory bus/cache-coherency level in a single uninterruptible hardware cycle. This allows lock-free atomic counters (like Java's `LongAdder`/`AtomicLong`) without invoking OS kernel sleep/wake syscalls.",
        "keyTakeaway": "Lock-free structures use hardware atomic instructions (CAS/Fetch-and-Add) to avoid expensive OS mutex transitions.",
        "companies": ["Google", "Amazon", "Meta", "Microsoft"],
        "tags": ["atomic-operations", "cas", "lock-free", "concurrency"]
    },

    # =========================================================================
    # TOPIC 3: JAVA (Q21 - Q30)
    # =========================================================================
    {
        "id": 21,
        "topic": "Java",
        "subtopic": "Collections & Concurrency",
        "difficulty": "Intermediate",
        "scenario": "A multi-threaded session cache stores user tokens in a `HashMap<String, UserSession>`. Thread 1 iterates over the map entries to purge expired sessions. Concurrently, Thread 2 authenticates a new user and invokes `map.put(userId, newSession)`. Thread 1 crashes with `ConcurrentModificationException`.",
        "question": "Why did Thread 1 throw this exception, and what is the thread-safe drop-in replacement that allows concurrent iteration without locking the entire map?",
        "options": [
            {"id": "A", "text": "HashMap iterators use fail-fast mechanisms via `modCount`; replace with `ConcurrentHashMap` which uses volatile reads and CAS / synchronized bucket-level node locking."},
            {"id": "B", "text": "Thread 1 ran out of stack memory; replace with `TreeMap`."},
            {"id": "C", "text": "HashMap key strings are not immutable; replace with `Hashtable`."},
            {"id": "D", "text": "JVM garbage collector moved the map; replace with `LinkedHashMap`."}
        ],
        "correctOption": "A",
        "explanation": "Standard `HashMap` iterators maintain a `modCount`. If the map is modified structurally during iteration, the iterator detects `expectedModCount != modCount` and immediately fails fast. `ConcurrentHashMap` provides a weakly consistent iterator that reflects state at creation without throwing `ConcurrentModificationException` and locks only individual hash buckets on writes.",
        "keyTakeaway": "ConcurrentHashMap enables high-concurrency read/write operations with bucket-level lock striping, avoiding fail-fast exceptions.",
        "companies": ["Amazon", "Oracle", "Infosys", "Zoho"],
        "tags": ["java-collections", "concurrenthashmap", "fail-fast", "multithreading"]
    },
    {
        "id": 22,
        "topic": "Java",
        "subtopic": "JVM Memory Management & Garbage Collection",
        "difficulty": "Advanced",
        "scenario": "A Spring Boot application using Hibernate and CGLIB proxies runs out of memory after 4 days of uptime with error: `java.lang.OutOfMemoryError: Metaspace`. Heap dump analysis shows only 20% of Java heap (-Xmx4g) is in use.",
        "question": "What is the cause of this OOM, and what JVM parameter controls this memory region?",
        "options": [
            {"id": "A", "text": "Young Generation (Eden space) is full; adjust `-Xmn`."},
            {"id": "B", "text": "Dynamic class generation and class loaders are leaking loaded class metadata into off-heap native memory; controlled by `-XX:MaxMetaspaceSize`."},
            {"id": "C", "text": "The thread stack size is too small; adjust `-Xss`."},
            {"id": "D", "text": "String Constant Pool overflowed into the Survivor space."}
        ],
        "correctOption": "B",
        "explanation": "In Java 8+, Metaspace replaced PermGen. It resides in native process memory (off-heap) and holds Class metadata, method bytecodes, and reflection descriptors. When frameworks (CGLIB, Spring AOP) dynamically generate proxy classes without unloading their ClassLoaders, Metaspace grows until native OS memory is exhausted.",
        "keyTakeaway": "Metaspace stores class metadata in native memory. ClassLoader leaks cause Metaspace OOMs independently of Java heap usage.",
        "companies": ["Amazon", "Microsoft", "Payoda", "TCS"],
        "tags": ["jvm-memory", "metaspace", "garbage-collection", "oom"]
    },
    {
        "id": 23,
        "topic": "Java",
        "subtopic": "Strings & Memory Pool",
        "difficulty": "Beginner",
        "scenario": "A developer runs the following Java code snippet:\n```java\nString s1 = \"InterviewAce\";\nString s2 = new String(\"InterviewAce\");\nString s3 = s2.intern();\nSystem.out.println((s1 == s2) + \" \" + (s1 == s3) + \" \" + s1.equals(s2));\n```",
        "question": "What is the exact console output produced by this execution?",
        "options": [
            {"id": "A", "text": "false true true"},
            {"id": "B", "text": "true true true"},
            {"id": "C", "text": "false false true"},
            {"id": "D", "text": "true false true"}
        ],
        "correctOption": "A",
        "explanation": "`s1` refers to the literal in the String Constant Pool. `s2` creates an explicit new object in the general Java heap, so `s1 == s2` is `false` (different object references). `s2.intern()` returns the canonical reference from the String Constant Pool, which matches `s1`, so `s1 == s3` is `true`. `.equals()` compares character contents, which is `true`.",
        "keyTakeaway": "String literals live in the Constant Pool; `new String()` allocates in heap; `intern()` returns pool reference; `==` compares references.",
        "companies": ["Amazon", "TCS", "Accenture", "Cognizant"],
        "tags": ["strings", "intern-pool", "equals-vs-equals", "core-java"]
    },
    {
        "id": 24,
        "topic": "Java",
        "subtopic": "Exception Handling & Resource Management",
        "difficulty": "Intermediate",
        "scenario": "Consider the following Java 7+ try-with-resources snippet:\n```java\ntry (MyResource r1 = new MyResource(\"R1\");\n     MyResource r2 = new MyResource(\"R2\")) {\n    throw new RuntimeException(\"Work Failed\");\n}\n```\nBoth resources implement `AutoCloseable` and print their close event in `close()`.",
        "question": "In what order are the resources closed, and how is the primary exception handled if `close()` also throws an exception?",
        "options": [
            {"id": "A", "text": "R1 closes first, then R2; any close exception overwrites the work exception."},
            {"id": "B", "text": "R2 closes first, then R1 (reverse order of declaration); any close exceptions are added as 'Suppressed Exceptions' to the primary exception."},
            {"id": "C", "text": "Resources are closed concurrently on background threads."},
            {"id": "D", "text": "Neither resource is closed because a RuntimeException was thrown."}
        ],
        "correctOption": "B",
        "explanation": "Try-with-resources closes resources in the reverse order of their declaration (LIFO stack order: R2 then R1). If an exception was thrown in the `try` block and subsequent `close()` methods also throw exceptions, the primary exception is propagated while the close exceptions are preserved via `Throwable.addSuppressed()`.",
        "keyTakeaway": "Try-with-resources guarantees LIFO closing order and attaches cleanup exceptions as suppressed exceptions without losing the original root cause.",
        "companies": ["Oracle", "Microsoft", "Freshworks", "Deloitte"],
        "tags": ["try-with-resources", "autocloseable", "exceptions", "suppressed-exceptions"]
    },
    {
        "id": 25,
        "topic": "Java",
        "subtopic": "Streams API & Lazy Evaluation",
        "difficulty": "Intermediate",
        "scenario": "A developer runs the following stream operation:\n```java\nList<String> list = List.of(\"cat\", \"elephant\", \"dog\", \"bear\");\nStream<String> stream = list.stream()\n    .filter(s -> {\n        System.out.print(\"F:\" + s + \" \");\n        return s.length() > 3;\n    })\n    .map(s -> {\n        System.out.print(\"M:\" + s + \" \");\n        return s.toUpperCase();\n    });\nSystem.out.print(\"START \");\nString result = stream.findFirst().orElse(\"\");\nSystem.out.print(\"END:\" + result);\n```",
        "question": "What is printed to the console?",
        "options": [
            {"id": "A", "text": "F:cat F:elephant F:dog F:bear M:elephant M:bear START END:ELEPHANT"},
            {"id": "B", "text": "START F:cat F:elephant M:elephant END:ELEPHANT"},
            {"id": "C", "text": "START F:cat F:elephant F:dog F:bear M:cat M:elephant END:ELEPHANT"},
            {"id": "D", "text": "START END:ELEPHANT F:cat F:elephant"}
        ],
        "correctOption": "B",
        "explanation": "Java Streams are evaluated lazily. No intermediate operations execute until the terminal operation (`findFirst()`) is invoked after 'START '. Streams process elements horizontally pipeline-by-pipeline: 'cat' fails filter (len <= 3); 'elephant' passes filter, enters map, prints 'M:elephant', and `findFirst()` short-circuits immediately without processing 'dog' or 'bear'.",
        "keyTakeaway": "Stream intermediate operations are lazy and short-circuit when terminal operations like findFirst()/anyMatch() are satisfied.",
        "companies": ["Amazon", "Google", "Zoho", "Cognizant"],
        "tags": ["java-streams", "lazy-evaluation", "short-circuit", "functional"]
    },
    {
        "id": 26,
        "topic": "Java",
        "subtopic": "Volatile vs Atomic Operations",
        "difficulty": "Intermediate",
        "scenario": "A multi-threaded counter uses `private volatile int counter = 0;`.\n10 worker threads simultaneously execute `counter++` 10,000 times each. After all threads complete, the developer expects `counter == 100,000`.",
        "question": "Why does the final value of `counter` almost always end up significantly less than 100,000?",
        "options": [
            {"id": "A", "text": "The `volatile` keyword guarantees memory visibility across CPU caches, but `counter++` is a non-atomic composite operation (read, modify, write) vulnerable to race conditions; `AtomicInteger` should be used instead."},
            {"id": "B", "text": "`volatile` variables are cached in local thread registers and never flushed to main memory."},
            {"id": "C", "text": "Integer overflow occurred at 65,535."},
            {"id": "D", "text": "The JVM deadlocked while acquiring the volatile lock."}
        ],
        "correctOption": "A",
        "explanation": "`volatile` guarantees that reads and writes bypass CPU registers and hit main memory directly (happens-before ordering). However, `counter++` is three distinct bytecode operations: `getfield`, `iadd`, `putfield`. Two threads can read the same value concurrently, increment it, and overwrite each other. `AtomicInteger.incrementAndGet()` uses hardware CAS to guarantee atomicity.",
        "keyTakeaway": "Volatile provides visibility, not atomicity. Compound operations (like increment) require atomic classes or synchronization.",
        "companies": ["Amazon", "Goldman Sachs", "Microsoft", "Payoda"],
        "tags": ["volatile", "atomicity", "multithreading", "race-condition"]
    },
    {
        "id": 27,
        "topic": "Java",
        "subtopic": "ClassLoader & Delegation Model",
        "difficulty": "Advanced",
        "scenario": "In a Java enterprise container, a custom ClassLoader needs to load a modified class `com.app.Service`. According to standard Java ClassLoader architecture, when `loadClass()` is invoked, what is the default delegation hierarchy?",
        "question": "What is the parent-delegation order in standard Java SE ClassLoaders?",
        "options": [
            {"id": "A", "text": "Bootstrap ClassLoader -> Platform/Extension ClassLoader -> Application (System) ClassLoader"},
            {"id": "B", "text": "Application ClassLoader -> Bootstrap ClassLoader -> Extension ClassLoader"},
            {"id": "C", "text": "Child ClassLoader always loads locally first before asking parent"},
            {"id": "D", "text": "Operating System dynamic linker directly resolves classes"}
        ],
        "correctOption": "A",
        "explanation": "Standard Java ClassLoaders follow the Parent Delegation Model: before loading a class itself, a ClassLoader delegates to its parent, cascading up to the Bootstrap ClassLoader (which loads core rt.jar / java.base modules). Only if all ancestors fail to locate the class (`ClassNotFoundException`) does the child attempt to load it locally.",
        "keyTakeaway": "Parent delegation prevents core Java classes (like java.lang.String) from being hijacked by untrusted custom loaders.",
        "companies": ["Oracle", "Red Hat", "IBM", "Capgemini"],
        "tags": ["classloader", "jvm-internals", "security", "architecture"]
    },
    {
        "id": 28,
        "topic": "Java",
        "subtopic": "HashMap Internal Architecture (Java 8+)",
        "difficulty": "Intermediate",
        "scenario": "A malicious actor discovers the hash function of a web server and floods it with 10,000 HTTP parameters that produce the exact same `hashCode()`. In Java 7, this degraded HashMap lookup from O(1) to O(N) linked list traversal, causing high CPU DoS.",
        "question": "How did Java 8 restructure HashMap buckets to prevent this O(N) hash collision vulnerability?",
        "options": [
            {"id": "A", "text": "It converts the bucket from a singly linked list to a balanced Red-Black Tree (`TreeNode`) once the bucket length reaches 8 (TREEIFY_THRESHOLD), reducing worst-case lookup to O(log N)."},
            {"id": "B", "text": "It throws a `HashCollisionException` and terminates the JVM."},
            {"id": "C", "text": "It changes the hash algorithm to SHA-256 automatically."},
            {"id": "D", "text": "It discards the collided keys and keeps only the latest one."}
        ],
        "correctOption": "A",
        "explanation": "Java 8 upgraded HashMap: when the number of items in a single collision bucket exceeds `TREEIFY_THRESHOLD` (8) and the overall map capacity is at least 64, the linked list transforms into a balanced Red-Black Tree. This caps search time at O(log N) rather than O(N), mitigating HashDoS attacks.",
        "keyTakeaway": "Java 8 treeifies dense collision buckets into Red-Black Trees at threshold 8, guaranteeing O(log N) worst-case lookup.",
        "companies": ["Google", "Amazon", "Microsoft", "TCS"],
        "tags": ["hashmap", "red-black-tree", "hash-collision", "java8"]
    },
    {
        "id": 29,
        "topic": "Java",
        "subtopic": "Garbage Collector Algorithms",
        "difficulty": "Advanced",
        "scenario": "An ultra-low latency algorithmic trading engine runs on a 64GB RAM server. The default G1 Garbage Collector causes periodic 40-millisecond 'Stop-The-World' pauses during mixed collection cycles, causing missed trade orders.",
        "question": "Which modern concurrent low-latency JVM garbage collector achieves sub-millisecond maximum pause times regardless of heap size?",
        "options": [
            {"id": "A", "text": "Serial GC (`-XX:+UseSerialGC`)"},
            {"id": "B", "text": "Parallel Throughput GC (`-XX:+UseParallelGC`)"},
            {"id": "C", "text": "Z Garbage Collector (ZGC) or Shenandoah GC"},
            {"id": "D", "text": "CMS (Concurrent Mark Sweep)"}
        ],
        "correctOption": "C",
        "explanation": "ZGC (and Shenandoah) perform virtually all garbage collection work concurrently with application threads, including mark, relocate, and reference processing. By utilizing colored pointers and load barriers, pause times consistently stay under 1ms, even on terabyte-scale heaps.",
        "keyTakeaway": "ZGC and Shenandoah provide sub-millisecond Stop-The-World pauses by performing object relocation concurrently.",
        "companies": ["Goldman Sachs", "Citadel", "Amazon", "Google"],
        "tags": ["zgc", "garbage-collection", "stop-the-world", "low-latency"]
    },
    {
        "id": 30,
        "topic": "Java",
        "subtopic": "Serialization & Versioning",
        "difficulty": "Intermediate",
        "scenario": "A Java microservice serializes a `UserProfile` object to a Redis cache. A developer adds a new field `private String phoneNumber;` to `UserProfile` without declaring a `serialVersionUID`. When deploying the new version, reading existing cached profiles from Redis throws `java.io.InvalidClassException: local class incompatible`.",
        "question": "Why did Java serialization fail and how is backward compatibility maintained?",
        "options": [
            {"id": "A", "text": "The JVM computes a default `serialVersionUID` hash based on class members; adding a field changes this hash. Defining an explicit `private static final long serialVersionUID = 1L;` allows compatible deserialization."},
            {"id": "B", "text": "Redis does not support Java bytecode."},
            {"id": "C", "text": "New fields must always be annotated with `@Transient`."},
            {"id": "D", "text": "Java forbids deserializing objects with different field counts under all circumstances."}
        ],
        "correctOption": "A",
        "explanation": "If a serializable class does not declare an explicit `serialVersionUID`, the Java runtime calculates one based on class structure, fields, and interfaces. Any modification changes the generated hash, causing an `InvalidClassException` on deserialization. Declaring a fixed `serialVersionUID` maintains cross-version compatibility.",
        "keyTakeaway": "Always declare a private static final long serialVersionUID to prevent deserialization failure across software releases.",
        "companies": ["Amazon", "Oracle", "Cognizant", "Wipro"],
        "tags": ["serialization", "serialversionuid", "redis", "compatibility"]
    }
]

print(f"Loaded {len(MCQ_DATA_RAW)} base questions.")
