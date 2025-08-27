
# Practice Questions Database
# Contains all MCQ questions organized by computer science domains

practice_questions = {
    'software-engineering': [
        {
            'question': 'Which software development model follows a linear sequential approach?',
            'options': ['Agile', 'Waterfall', 'Spiral', 'RAD'],
            'correct': 1
        },
        {
            'question': 'What does SOLID principles stand for in software engineering?',
            'options': ['Single responsibility, Open-closed, Liskov substitution, Interface segregation, Dependency inversion', 'Software Object Logic Implementation Design', 'System Oriented Language Integration Development', 'Structured Object Linking Interface Database'],
            'correct': 0
        },
        {
            'question': 'Which design pattern ensures a class has only one instance?',
            'options': ['Factory', 'Observer', 'Singleton', 'Strategy'],
            'correct': 2
        },
        {
            'question': 'What is the main purpose of version control systems?',
            'options': ['Code compilation', 'Track changes and collaborate', 'Performance optimization', 'Bug detection'],
            'correct': 1
        },
        {
            'question': 'Which testing approach tests individual components?',
            'options': ['Integration testing', 'System testing', 'Unit testing', 'Acceptance testing'],
            'correct': 2
        },
        {
            'question': 'What does CI/CD stand for?',
            'options': ['Code Integration/Code Deployment', 'Continuous Integration/Continuous Deployment', 'Computer Intelligence/Computer Database', 'Central Integration/Central Development'],
            'correct': 1
        },
        {
            'question': 'Which UML diagram shows object interactions over time?',
            'options': ['Class diagram', 'Use case diagram', 'Sequence diagram', 'Activity diagram'],
            'correct': 2
        },
        {
            'question': 'What is refactoring in software development?',
            'options': ['Adding new features', 'Fixing bugs', 'Improving code structure without changing functionality', 'Testing the application'],
            'correct': 2
        },
        {
            'question': 'Which metric measures software complexity?',
            'options': ['Lines of code', 'Cyclomatic complexity', 'Response time', 'Memory usage'],
            'correct': 1
        },
        {
            'question': 'What is the primary goal of software architecture?',
            'options': ['Writing code faster', 'Managing system complexity and structure', 'Reducing development cost', 'Improving user interface'],
            'correct': 1
        }
    ],
    'data-structures': [
        {
            'question': 'Which data structure follows LIFO principle?',
            'options': ['Queue', 'Stack', 'Array', 'Linked List'],
            'correct': 1
        },
        {
            'question': 'What is the time complexity of searching in a balanced binary search tree?',
            'options': ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
            'correct': 1
        },
        {
            'question': 'Which data structure is best for implementing recursion?',
            'options': ['Queue', 'Stack', 'Array', 'Hash table'],
            'correct': 1
        },
        {
            'question': 'In a hash table, what happens when two keys hash to the same index?',
            'options': ['Error occurs', 'Collision occurs', 'Data is lost', 'Automatic resize'],
            'correct': 1
        },
        {
            'question': 'Which traversal visits nodes in ascending order in BST?',
            'options': ['Pre-order', 'In-order', 'Post-order', 'Level-order'],
            'correct': 1
        },
        {
            'question': 'What is the space complexity of merge sort?',
            'options': ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
            'correct': 2
        },
        {
            'question': 'Which data structure is used for BFS traversal?',
            'options': ['Stack', 'Queue', 'Priority Queue', 'Deque'],
            'correct': 1
        },
        {
            'question': 'What is the worst-case time complexity of quick sort?',
            'options': ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
            'correct': 2
        },
        {
            'question': 'Which data structure allows insertion and deletion at both ends?',
            'options': ['Stack', 'Queue', 'Deque', 'Array'],
            'correct': 2
        },
        {
            'question': 'In a min-heap, where is the smallest element located?',
            'options': ['At any leaf node', 'At the root', 'At the rightmost node', 'At the last level'],
            'correct': 1
        }
    ],
    'algorithms': [
        {
            'question': 'Which algorithm is used to find shortest path in weighted graphs?',
            'options': ['BFS', 'DFS', 'Dijkstra', 'Kruskal'],
            'correct': 2
        },
        {
            'question': 'What is the time complexity of binary search?',
            'options': ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
            'correct': 1
        },
        {
            'question': 'Which sorting algorithm has the best average-case performance?',
            'options': ['Bubble sort', 'Selection sort', 'Quick sort', 'Insertion sort'],
            'correct': 2
        },
        {
            'question': 'What technique does dynamic programming use?',
            'options': ['Divide and conquer', 'Greedy approach', 'Memoization', 'Backtracking'],
            'correct': 2
        },
        {
            'question': 'Which algorithm finds minimum spanning tree?',
            'options': ['Dijkstra', 'Floyd-Warshall', 'Kruskal', 'Bellman-Ford'],
            'correct': 2
        },
        {
            'question': 'What is the space complexity of recursive factorial?',
            'options': ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
            'correct': 2
        },
        {
            'question': 'Which search algorithm works on sorted arrays?',
            'options': ['Linear search', 'Binary search', 'Jump search', 'Both B and C'],
            'correct': 3
        },
        {
            'question': 'What is the best-case time complexity of insertion sort?',
            'options': ['O(1)', 'O(n)', 'O(n log n)', 'O(n²)'],
            'correct': 1
        },
        {
            'question': 'Which algorithm uses divide and conquer strategy?',
            'options': ['Bubble sort', 'Merge sort', 'Selection sort', 'Insertion sort'],
            'correct': 1
        },
        {
            'question': 'What is the time complexity of finding all pairs shortest path using Floyd-Warshall?',
            'options': ['O(n²)', 'O(n³)', 'O(n log n)', 'O(n⁴)'],
            'correct': 1
        }
    ],
    'databases': [
        {
            'question': 'Which normal form eliminates transitive dependencies?',
            'options': ['1NF', '2NF', '3NF', 'BCNF'],
            'correct': 2
        },
        {
            'question': 'What does ACID stand for in database transactions?',
            'options': ['Atomicity, Consistency, Isolation, Durability', 'Automatic, Consistent, Independent, Distributed', 'Atomic, Concurrent, Integrated, Dependent', 'Access, Control, Identity, Database'],
            'correct': 0
        },
        {
            'question': 'Which SQL command is used to remove a table?',
            'options': ['DELETE', 'REMOVE', 'DROP', 'CLEAR'],
            'correct': 2
        },
        {
            'question': 'What is a foreign key?',
            'options': ['A unique identifier', 'A reference to primary key of another table', 'An encrypted key', 'A backup key'],
            'correct': 1
        },
        {
            'question': 'Which join returns all records from both tables?',
            'options': ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'],
            'correct': 3
        },
        {
            'question': 'What is database normalization?',
            'options': ['Data encryption', 'Removing redundancy', 'Creating backups', 'Performance optimization'],
            'correct': 1
        },
        {
            'question': 'Which index type allows duplicate values?',
            'options': ['Primary index', 'Unique index', 'Composite index', 'Non-unique index'],
            'correct': 3
        },
        {
            'question': 'What is a deadlock in databases?',
            'options': ['Server crash', 'Two transactions waiting for each other', 'Database corruption', 'Network failure'],
            'correct': 1
        },
        {
            'question': 'Which SQL clause is used to filter groups?',
            'options': ['WHERE', 'HAVING', 'GROUP BY', 'ORDER BY'],
            'correct': 1
        },
        {
            'question': 'What is the purpose of database indexing?',
            'options': ['Data security', 'Faster data retrieval', 'Data backup', 'Storage optimization'],
            'correct': 1
        }
    ],
    'networks': [
        {
            'question': 'Which layer of OSI model handles routing?',
            'options': ['Physical', 'Data Link', 'Network', 'Transport'],
            'correct': 2
        },
        {
            'question': 'What is the maximum length of an Ethernet frame?',
            'options': ['1024 bytes', '1500 bytes', '2048 bytes', '4096 bytes'],
            'correct': 1
        },
        {
            'question': 'Which protocol is connectionless?',
            'options': ['TCP', 'UDP', 'HTTP', 'FTP'],
            'correct': 1
        },
        {
            'question': 'What does DNS stand for?',
            'options': ['Data Network System', 'Domain Name System', 'Digital Network Service', 'Dynamic Name Server'],
            'correct': 1
        },
        {
            'question': 'Which IP address class has the most host addresses?',
            'options': ['Class A', 'Class B', 'Class C', 'Class D'],
            'correct': 0
        },
        {
            'question': 'What is the default port number for HTTP?',
            'options': ['21', '23', '80', '443'],
            'correct': 2
        },
        {
            'question': 'Which protocol is used for secure web browsing?',
            'options': ['HTTP', 'HTTPS', 'FTP', 'SMTP'],
            'correct': 1
        },
        {
            'question': 'What is the purpose of ARP protocol?',
            'options': ['Routing packets', 'Resolving IP to MAC address', 'Error checking', 'Flow control'],
            'correct': 1
        },
        {
            'question': 'Which device operates at the Network layer?',
            'options': ['Hub', 'Switch', 'Router', 'Bridge'],
            'correct': 2
        },
        {
            'question': 'What is the subnet mask for a /24 network?',
            'options': ['255.255.255.0', '255.255.0.0', '255.0.0.0', '255.255.255.255'],
            'correct': 0
        }
    ],
    'operating-systems': [
        {
            'question': 'Which scheduling algorithm can cause starvation?',
            'options': ['Round Robin', 'FCFS', 'SJF', 'Priority'],
            'correct': 3
        },
        {
            'question': 'What is a deadlock?',
            'options': ['System crash', 'Processes waiting for each other indefinitely', 'Memory overflow', 'CPU overload'],
            'correct': 1
        },
        {
            'question': 'Which memory management technique divides memory into fixed-size blocks?',
            'options': ['Segmentation', 'Paging', 'Partitioning', 'Virtual memory'],
            'correct': 1
        },
        {
            'question': 'What is the purpose of system calls?',
            'options': ['Hardware communication', 'Interface between user and kernel', 'Process scheduling', 'Memory allocation'],
            'correct': 1
        },
        {
            'question': 'Which algorithm is used for page replacement?',
            'options': ['FIFO', 'LRU', 'Optimal', 'All of the above'],
            'correct': 3
        },
        {
            'question': 'What is a race condition?',
            'options': ['Fast execution', 'Multiple processes accessing shared data', 'CPU competition', 'Memory race'],
            'correct': 1
        },
        {
            'question': 'Which IPC mechanism is fastest?',
            'options': ['Pipes', 'Message queues', 'Shared memory', 'Sockets'],
            'correct': 2
        },
        {
            'question': 'What is the difference between thread and process?',
            'options': ['No difference', 'Threads share memory space', 'Processes are faster', 'Threads use more memory'],
            'correct': 1
        },
        {
            'question': 'Which file system is used by Windows?',
            'options': ['ext4', 'NTFS', 'FAT32', 'Both B and C'],
            'correct': 3
        },
        {
            'question': 'What is virtual memory?',
            'options': ['RAM only', 'Hard disk only', 'Combination of RAM and disk', 'Cache memory'],
            'correct': 2
        }
    ]
}
