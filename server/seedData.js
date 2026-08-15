const seedQuestions = [
  // MongoDB (1-20)
  {
    id: 1,
    category: "MongoDB",
    title: "1. Aggregation pipeline and its stages",
    analogy: "A factory conveyor belt — raw material (documents) goes in one end, and at each station along the belt something happens to it (filtered, reshaped, grouped, summed), until a finished product comes out the other end.",
    explanation: "The pipeline is a list of stages you chain together, and each stage's output becomes the next stage's input. $match filters documents (like a WHERE clause), $group aggregates them (like SUM/COUNT/AVG per group), $project picks/reshapes fields, $sort and $limit order and cap the results.",
    answer: "The aggregation pipeline processes documents through a series of stages — each stage transforms the data and passes it to the next. For example, I'd use $match to filter orders by status, then $group to sum totals per user, similar to a GROUP BY in SQL, but composable into a single pipeline."
  },
  {
    id: 2,
    category: "MongoDB",
    title: "2. Indexing and compound indexes",
    analogy: "The index at the back of a textbook. Without it, finding a topic means flipping through every page (a collection scan). With it, you jump straight to the right page.",
    explanation: "An index is a sorted structure on one or more fields that MongoDB uses to avoid scanning the whole collection. A compound index covers multiple fields together, e.g. {userId: 1, createdAt: -1}. It follows the \"prefix rule\" — it speeds up queries on userId alone, or userId + createdAt together, but not createdAt by itself.",
    answer: "Indexes let MongoDB avoid a full collection scan by maintaining a sorted structure on the queried fields. Compound indexes support multiple fields, but only in the order they're defined — so I design them to match my most common query patterns, field order included."
  },
  {
    id: 3,
    category: "MongoDB",
    title: "3. find() vs findOne() vs aggregate()",
    analogy: "find() is casting a net and pulling up everything that matches; findOne() is grabbing the single first fish you see; aggregate() is running the whole catch through a processing pipeline before you get your final result.",
    explanation: "find() returns a cursor over all matches. findOne() short-circuits and returns just the first match — efficient for unique lookups like \"get user by email.\" aggregate() is for anything beyond a simple filter — grouping, joining, reshaping.",
    answer: "I use findOne() when I know I want a single unique document, like a login lookup by email — it's cheaper than fetching a cursor. find() for general filtering, and aggregate() once I need to transform or combine data, not just filter it."
  },
  {
    id: 4,
    category: "MongoDB",
    title: "4. Optimizing MongoDB query performance",
    analogy: "Tuning a car — you don't guess what's slow, you check the diagnostics first.",
    explanation: "Run .explain(\"executionStats\") to see if a query is using an index (IXSCAN) or scanning everything (COLLSCAN). Add indexes matching real query patterns, project only the fields you need, avoid unanchored regex, and paginate instead of returning huge result sets.",
    answer: "First I'd profile the query with .explain() to confirm whether it's hitting an index. From there — add the right index, limit returned fields with projection, and avoid patterns like unanchored regex that can't use an index at all."
  },
  {
    id: 5,
    category: "MongoDB",
    title: "5. Schema design & modeling relationships (1:1, 1:N, N:N)",
    analogy: "Packing for a trip — things you'll always use together go in the same bag (embed); things you might need separately go in different bags you can grab independently (reference).",
    explanation: "1:1 — usually embed (user + profile). 1:N — embed if the \"many\" side is small and bounded and always read with the parent (blog post + a few comments); reference if it's unbounded (user + years of orders). N:N — reference both directions with arrays of IDs, or use a join collection.",
    answer: "I design around access patterns, not just the data's natural shape. If related data is small, bounded, and always fetched together, I embed it for a single fast read. If it's large, grows over time, or is shared across multiple parents, I reference it to avoid duplication."
  },
  {
    id: 6,
    category: "MongoDB",
    title: "6. Data validation",
    analogy: "A bouncer at the door — nothing malformed gets into the collection in the first place.",
    explanation: "MongoDB supports $jsonSchema validation at the collection level to enforce required fields, types, and constraints at the DB layer. Most teams also validate in the app layer (Mongoose schemas) because it gives cleaner, more specific error messages back to the user.",
    answer: "I typically validate at both layers — Mongoose schemas in the app for good UX-facing error messages, and $jsonSchema at the collection level as a safety net so bad data can't sneak in even from a direct DB write."
  },
  {
    id: 7,
    category: "MongoDB",
    title: "7. Transactions",
    analogy: "A bank transfer — money must leave one account and arrive in the other, or neither happens. You can't have it disappear in between.",
    explanation: "Multi-document ACID transactions group several writes so they all commit or all roll back together. Use them when an operation touches multiple documents/collections that must stay consistent — but sparingly, since they add locking overhead; single-document atomic updates are cheaper when they're enough.",
    answer: "I reach for transactions when a business operation spans multiple documents that must succeed or fail together — like transferring balance between two accounts. For anything that fits in a single document update, I'd avoid the overhead of a transaction."
  },
  {
    id: 8,
    category: "MongoDB",
    title: "8. Capped collections",
    analogy: "A security camera that only keeps the last 24 hours of footage — once it's full, new footage overwrites the oldest automatically.",
    explanation: "A fixed-size collection that auto-deletes its oldest documents once it hits the size cap, preserving insertion order. Good for logs or recent-activity feeds where old data is naturally disposable.",
    answer: "Capped collections are great for things like application logs or recent-activity feeds, where I want a rolling window of recent data without writing a manual cleanup job."
  },
  {
    id: 9,
    category: "MongoDB",
    title: "9. Concurrency handling",
    analogy: "Multiple people editing different rooms in a house at once — as long as they're not in the same room, nobody's blocked.",
    explanation: "MongoDB (WiredTiger engine) locks at the document level, so writes to different documents don't block each other. It uses MVCC so readers see a consistent snapshot without blocking concurrent writers.",
    answer: "MongoDB locks at the document level rather than the whole collection, so concurrent writes to different documents don't contend with each other — which is a big part of why it scales well under concurrent load."
  },
  {
    id: 10,
    category: "MongoDB",
    title: "10. Change streams",
    analogy: "Subscribing to notifications instead of refreshing the page every 5 seconds to check for updates.",
    explanation: "Change streams let your app subscribe to real-time inserts/updates/deletes on a collection (built on the internal oplog), so you can react instantly instead of polling.",
    answer: "I'd use change streams to push real-time updates — for example, notifying a connected client over a websocket the moment a document changes, without polling the database."
  },
  {
    id: 11,
    category: "MongoDB",
    title: "11. populate() vs $lookup",
    analogy: "populate() is asking a friend to go fetch related info for you after the fact; $lookup is doing the whole join yourself, in one trip.",
    explanation: "populate() is a Mongoose feature that resolves referenced IDs via extra queries behind the scenes — simple, but can mean multiple round-trips. $lookup is a native aggregation stage that performs a real left-outer join at the database level in a single query — faster for complex joins.",
    answer: "For simple cases I'll use Mongoose's populate() for readability. But for performance-sensitive joins, or anything combined with grouping/filtering, I'd use $lookup in an aggregation pipeline since it resolves in a single database round-trip."
  },
  {
    id: 12,
    category: "MongoDB",
    title: "12. Efficient pagination",
    analogy: ".skip() is walking past every page to get to page 50; keyset pagination is jumping straight there using a bookmark.",
    explanation: ".skip() + .limit() is simple but gets slow at large offsets because MongoDB still has to walk past all skipped documents. Keyset/cursor pagination filters on the last-seen _id or sort field ({_id: {$gt: lastId}}) plus .limit() — it uses the index directly, so it stays fast no matter how deep you page.",
    answer: "For small datasets, skip/limit is fine. But for large, infinite-scroll-style pagination, I'd use cursor-based pagination — filtering on the last document's ID — since it scales without slowing down on deep pages."
  },
  {
    id: 13,
    category: "MongoDB",
    title: "13. $facet stage",
    analogy: "Running several different analyses on the same batch of data at once, instead of processing it multiple times from scratch.",
    explanation: "$facet runs multiple aggregation sub-pipelines on the same input set in parallel within one query — e.g. getting filtered results and category counts for a search page in a single round-trip.",
    answer: "I'd use $facet on something like a product search page, where I need both the paginated results and the category/filter counts — getting both in one aggregation call instead of two separate queries."
  },
  {
    id: 14,
    category: "MongoDB",
    title: "14. Horizontal scaling",
    analogy: "Instead of one giant warehouse holding everything, you split inventory across several smaller warehouses, and a dispatcher (router) knows which warehouse has what.",
    explanation: "Sharding partitions data across multiple servers based on a shard key. A mongos router directs each query to the right shard(s), and config servers track where everything lives. Picking a good shard key (high cardinality, evenly distributed) is critical — a bad key creates a \"hot\" shard that gets overloaded.",
    answer: "MongoDB scales horizontally through sharding — partitioning data across servers by a shard key. The key choice matters a lot; I'd pick something high-cardinality and evenly distributed to avoid creating a hotspot shard."
  },
  {
    id: 15,
    category: "MongoDB",
    title: "15. Embedded vs referenced documents",
    analogy: "Embedding is writing a friend's phone number directly in your own contact card; referencing is just noting their name and looking them up separately in the phonebook when you need details.",
    explanation: "Embedded data is fast to read (one query) but can bloat documents and duplicate data if reused elsewhere. Referenced data is normalized and avoids duplication but costs extra queries/joins. Rule of thumb: embed what's always read together and bounded in size; reference what's shared, large, or grows unbounded.",
    answer: "I embed when data is tightly coupled and always accessed together, like an address inside a user profile. I reference when data is reused across many parents or grows unbounded, like a user's order history."
  },
  {
    id: 16,
    category: "MongoDB",
    title: "16. Backup and restore",
    analogy: "Taking a snapshot photo of your data you can restore from later if something goes wrong.",
    explanation: "mongodump exports data in BSON; mongorestore imports it back. In production, Atlas offers continuous and point-in-time backups; self-hosted setups often use filesystem snapshots.",
    answer: "For local or small-scale needs I'd use mongodump/mongorestore. In production I'd rely on Atlas's continuous backup with point-in-time recovery, so I'm not manually managing dump files."
  },
  {
    id: 17,
    category: "MongoDB",
    title: "17. Enforcing uniqueness",
    analogy: "A \"one per customer\" rule enforced at the door, not just politely asked for.",
    explanation: "Create a unique index: db.users.createIndex({email: 1}, {unique: true}). Any insert/update that violates it throws a duplicate key error (E11000) — the database itself refuses the write, not just the application logic.",
    answer: "I'd enforce it with a unique index rather than relying only on an app-level check, since a unique index guarantees it at the database level even under concurrent writes, which an app-level check-then-insert can race on."
  },
  {
    id: 18,
    category: "MongoDB",
    title: "18. Atlas Triggers",
    analogy: "Setting up an automatic reaction — \"whenever X happens, do Y\" — without writing a server to watch for it.",
    explanation: "Serverless functions in Atlas that fire automatically on database events (via change streams) or on a schedule — e.g. sending a welcome email the moment a new user document is inserted.",
    answer: "Atlas Triggers let me react to data changes — like sending a welcome email on user signup — without standing up a separate service to poll or listen for those events."
  },
  {
    id: 19,
    category: "MongoDB",
    title: "19. TTL indexing",
    analogy: "Food with an expiry date that quietly disappears from the fridge on its own once it's gone bad — no one has to remember to throw it out.",
    explanation: "A TTL index automatically deletes documents a set number of seconds after a date field. Great for session tokens, OTPs, or cache entries that should self-expire.",
    answer: "For things like OTP codes or session tokens, I'd use a TTL index so they auto-expire and get cleaned up by MongoDB itself, instead of writing a cron job to delete stale records."
  },
  {
    id: 20,
    category: "MongoDB",
    title: "20. Monitoring and profiling queries",
    analogy: "A car's dashboard — you don't wait for the engine to fail, you watch the gauges.",
    explanation: ".explain() for individual queries, the built-in Database Profiler to log slow queries above a threshold, and Atlas's Performance Advisor for ongoing index suggestions and real-time metrics in production.",
    answer: "For ad-hoc debugging I'd use .explain(). In production I'd rely on the database profiler for slow-query logging and Atlas's Performance Advisor, which actually suggests missing indexes based on real query patterns."
  },

  // Express.js (21-40)
  {
    id: 21,
    category: "Express.js",
    title: "21. Middleware and its types",
    analogy: "Airport security checkpoints — your request passes through several checkpoints (auth, logging, validation) before it reaches its gate (the route handler), and each checkpoint can stop you or wave you through.",
    explanation: "Middleware are (req, res, next) functions that run in sequence. Types: application-level (app.use), router-level, error-handling (4-arg signature), built-in (express.json()), and third-party (cors, morgan).",
    answer: "Middleware lets me compose cross-cutting concerns — logging, auth, validation — as reusable steps the request passes through before hitting the actual route logic, instead of repeating that logic in every handler."
  },
  {
    id: 22,
    category: "Express.js",
    title: "22. Request/response flow",
    analogy: "A relay race — each middleware runs its leg and hands the baton (next()) to the next one, until someone crosses the finish line by sending a response.",
    explanation: "Express runs matching middleware/handlers top-to-bottom in registration order. If a handler never calls next() or sends a response, the request just hangs.",
    answer: "Requests flow through middleware in the order they're registered. Each one either passes control forward with next() or ends the cycle by sending a response — which is why middleware order in app.use() actually matters."
  },
  {
    id: 23,
    category: "Express.js",
    title: "23. Role of next()",
    analogy: "Saying \"you're clear, move to the next checkpoint\" — without it, the request just sits there forever.",
    explanation: "next() hands control to the next middleware/handler. next(err) skips straight to error-handling middleware, bypassing the normal chain.",
    answer: "next() is what keeps the middleware chain moving — forgetting to call it is one of the most common causes of a hanging request in Express."
  },
  {
    id: 24,
    category: "Express.js",
    title: "24. Global error handling",
    analogy: "A safety net under a trapeze act — no matter which act (route) fails, everything lands in the same net instead of crashing the whole show.",
    explanation: "A 4-argument middleware (err, req, res, next) placed last, after all routes. Errors get routed there via next(err) — including inside async handlers, since Express won't auto-catch a rejected promise.",
    answer: "I centralize error handling in a single error-handling middleware at the end of the stack, and route errors to it with next(err) — including wrapping async route handlers so a rejected promise doesn't crash the process silently."
  },
  {
    id: 25,
    category: "Express.js",
    title: "25. Structuring a scalable Express app",
    analogy: "Organizing a kitchen — prep station, cooking station, plating station, each with a clear job, instead of one person doing everything on one counter.",
    explanation: "Separate folders: routes/ (just wiring URLs to controllers), controllers/ (request handling), services/ (business logic), models/, middleware/, config/. Keeps things testable as the app grows.",
    answer: "I keep routes thin — just wiring — and push business logic into a services layer, so controllers stay readable and the logic itself is unit-testable without spinning up HTTP requests."
  },
  {
    id: 26,
    category: "Express.js",
    title: "26. Securing an Express API",
    analogy: "Locking your doors, installing an alarm, and not leaving spare keys under the mat — several layers, not one.",
    explanation: "helmet for secure headers, express-rate-limit to throttle abusive traffic, cors locked to trusted origins, input validation, HTTPS, and never leaking stack traces in error responses.",
    answer: "I layer several defenses — Helmet for headers, rate limiting against abuse, strict CORS, and thorough input validation — rather than relying on any single protection."
  },
  {
    id: 27,
    category: "Express.js",
    title: "27. Route param vs query param",
    analogy: "A route param is the street address (/users/42 — which user); a query param is optional instructions to the driver (?sort=desc — how to handle it).",
    explanation: "Route params identify a specific resource (req.params). Query params filter/modify the request (req.query).",
    answer: "I use route params to identify a specific resource, and query params for optional filtering or configuration — like /users/:id versus /users?role=admin."
  },
  {
    id: 28,
    category: "Express.js",
    title: "28. CORS",
    analogy: "A guest list at a club door — the browser checks your API's guest list before letting a website's JS talk to it.",
    explanation: "CORS is a browser-enforced security boundary controlling which origins can call your API. Configure via cors({origin: \"https://trusted.com\", credentials: true}).",
    answer: "CORS is enforced by the browser, not the server, to stop malicious sites from making authenticated requests to my API on a user's behalf. I configure it with an explicit origin allowlist rather than a wildcard, especially if cookies/credentials are involved."
  },
  {
    id: 29,
    category: "Express.js",
    title: "29. File uploads",
    analogy: "Having a dedicated intake clerk (multer) who checks and stores incoming packages before they reach anyone else.",
    explanation: "multer middleware parses multipart/form-data, storing files to disk, memory, or forwarding to cloud storage (S3, Cloudinary). Validate type/size before accepting.",
    answer: "I'd use multer to handle multipart uploads, validating file type and size up front, and typically streaming straight to cloud storage rather than keeping files on the app server."
  },
  {
    id: 30,
    category: "Express.js",
    title: "30. Logging in Express",
    analogy: "A flight recorder — you don't need it until something goes wrong, and then you really need it.",
    explanation: "morgan for HTTP request logging in dev; winston/pino for structured application logs with levels and JSON output for aggregation in production.",
    answer: "I'd use morgan for quick HTTP logging during development, and a structured logger like winston in production so logs are JSON-formatted and easy to search/aggregate."
  },
  {
    id: 31,
    category: "Express.js",
    title: "31. express-validator",
    analogy: "A form-checking clerk who rejects incomplete paperwork before it ever reaches the actual processing desk.",
    explanation: "Declarative middleware for validating/sanitizing request data (body(\"email\").isEmail()), keeping validation logic out of controllers with consistent error responses.",
    answer: "It lets me declare validation rules right at the route level, so bad input gets rejected consistently before it ever touches business logic."
  },
  {
    id: 32,
    category: "Express.js",
    title: "32. Preventing SQL/NoSQL injection",
    analogy: "Never letting a stranger's exact words become part of your instructions — you treat their input as data, never as commands.",
    explanation: "SQL: parameterized queries/prepared statements, never string-concatenating input. NoSQL: sanitize input to strip operators like $/ (express-mongo-sanitize) and validate types so an attacker can't pass {$gt: \"\"} where a plain string is expected.",
    answer: "For SQL I always use parameterized queries so user input is never interpreted as part of the query itself. For MongoDB, I sanitize input to strip operator keys like $ and validate types, since an unsanitized object could be used to bypass a query condition."
  },
  {
    id: 33,
    category: "Express.js",
    title: "33. Helmet",
    analogy: "A helmet — it doesn't stop every hit, but it protects against a bunch of common ones by default.",
    explanation: "Sets secure HTTP headers by default (CSP, HSTS, disabling X-Powered-By, MIME-sniffing protection) to guard against common attacks like clickjacking.",
    answer: "Helmet is a one-line way to apply a set of security-hardening headers by default — small effort, meaningful reduction in common attack surface."
  },
  {
    id: 34,
    category: "Express.js",
    title: "34. Role-based authorization",
    analogy: "A keycard system — your badge (role) determines which doors (routes) you can walk through.",
    explanation: "Store a role on the user (DB/JWT), then write middleware checking req.user.role against allowed roles before letting the request reach the handler.",
    answer: "I'd attach the user's role to the JWT payload or session, then use an authorize(role) middleware in front of sensitive routes — so authorization is enforced consistently, not duplicated per-controller."
  },
  {
    id: 35,
    category: "Express.js",
    title: "35. Virtual routes",
    analogy: "A summary page at a store that doesn't correspond to one specific shelf, but pulls together items from several.",
    explanation: "Not a strict Express term — usually refers to routes that compute/aggregate data on the fly (like /dashboard/summary) rather than mapping to one physical resource, or routes generated dynamically from config/DB rather than hardcoded.",
    answer: "I'd treat that as a route that doesn't map to a single resource but composes data from multiple sources — like a dashboard summary endpoint that aggregates several models into one response."
  },
  {
    id: 36,
    category: "Express.js",
    title: "36. Sync vs async middleware",
    analogy: "Sync middleware finishes its task on the spot and waves you through immediately; async middleware sends you to wait in another room and calls you back when it's ready.",
    explanation: "Sync middleware calls next() in the same tick. Async middleware does async work (DB/API calls) and must call next() inside .then()/await, and must catch its own errors — Express won't auto-catch a rejected promise.",
    answer: "The key difference in practice is error handling — with async middleware I have to explicitly catch errors and forward them via next(err), since an unhandled rejection won't be caught by Express automatically."
  },
  {
    id: 37,
    category: "Express.js",
    title: "37. Optimizing Express performance",
    analogy: "Removing unnecessary weight and friction before trying to go faster.",
    explanation: "Enable gzip (compression), cache with Redis/HTTP headers, avoid blocking sync work on the event loop, use clustering/PM2 for multi-core, keep middleware lean on hot paths, paginate large responses.",
    answer: "I'd start with compression and caching for quick wins, make sure nothing CPU-heavy is blocking the event loop, and use clustering to actually use all available CPU cores in production."
  },
  {
    id: 38,
    category: "Express.js",
    title: "38. Proxy in Express",
    analogy: "Telling your doorman \"the real visitors are coming through the lobby downstairs, not directly to you\" — so you trust the info it forwards.",
    explanation: "app.set(\"trust proxy\", true) tells Express it's behind a reverse proxy/load balancer, so it reads the real client IP/protocol from X-Forwarded-* headers instead of the proxy's own connection info.",
    answer: "When deploying behind something like Nginx or a load balancer, I set trust proxy so req.ip and secure-cookie logic reflect the real client, not the proxy."
  },
  {
    id: 39,
    category: "Express.js",
    title: "39. app.locals vs res.locals",
    analogy: "app.locals is a shared office notice board everyone can read all day; res.locals is a sticky note that only exists for the duration of one conversation.",
    explanation: "app.locals — app-wide variables persisting across the app's lifetime. res.locals — scoped to a single request/response cycle, useful for passing data between middleware and the final handler/view.",
    answer: "app.locals is for app-wide constants, res.locals for passing data down the middleware chain within a single request — like attaching the authenticated user after an auth middleware runs."
  },
  {
    id: 40,
    category: "Express.js",
    title: "40. Request tracing",
    analogy: "Giving every customer a ticket number the moment they walk in, so you can trace their whole visit across every department they touch.",
    explanation: "Generate/propagate a unique request ID via middleware, attach it to req and every log line for that request, so you can trace one request's full path through logs — especially valuable across microservices.",
    answer: "I'd attach a unique request ID early in the middleware chain and include it in every log line for that request, so I can trace a single request's full path — critical once you're debugging across multiple services."
  },

  // React.js (41-70)
  {
    id: 41,
    category: "React.js",
    title: "41. Reconciliation algorithm",
    analogy: "Proofreading a document by comparing it to the last draft and only marking what actually changed, instead of retyping the whole thing.",
    explanation: "React diffs the new virtual DOM tree against the previous one using heuristics — same element type → update in place; different type → unmount/remount; key prop → track list items by identity — avoiding an expensive full-tree comparison.",
    answer: "React doesn't re-render the whole DOM on every change — it diffs the new virtual tree against the previous one and applies only the minimal real DOM updates, using heuristics like element type and key to make that diff fast."
  },
  {
    id: 42,
    category: "React.js",
    title: "42. Controlled vs uncontrolled components",
    analogy: "Controlled is you writing on a form while someone reads and confirms every letter as you type it; uncontrolled is you filling out the form privately and only handing it over when asked.",
    explanation: "Controlled: input value lives in React state (value + onChange) — React is the source of truth, enabling validation as you type. Uncontrolled: the DOM holds the value, read via ref only when needed.",
    answer: "I default to controlled components when I need real-time validation or the value drives other UI state. I'll use uncontrolled for simpler forms where I just need the value on submit — it's less re-rendering overhead."
  },
  {
    id: 43,
    category: "React.js",
    title: "43. Context",
    analogy: "A building-wide PA announcement instead of passing a note hand-to-hand down every floor to reach the person who needs it.",
    explanation: "createContext/useContext lets you pass data down the tree without threading it through every intermediate component manually. Every consumer re-renders when the context value changes.",
    answer: "I reach for Context when data — like the current theme or authenticated user — needs to be accessible in many places, to avoid prop drilling it through components that don't actually need it."
  },
  {
    id: 44,
    category: "React.js",
    title: "44. Performance optimization techniques",
    analogy: "A chef who preps ingredients once (memoization) instead of re-chopping onions for every single order.",
    explanation: "React.memo skips re-rendering unchanged components; useMemo/useCallback avoid recomputing values/functions unnecessarily; code-splitting with lazy/Suspense; list virtualization; stable keys; avoiding inline object/function creation in JSX that breaks memoization.",
    answer: "I profile first with React DevTools before optimizing anything — then reach for memo/useMemo for expensive re-renders, code-splitting for bundle size, and virtualization for long lists. I try not to optimize prematurely since it adds complexity."
  },
  {
    id: 45,
    category: "React.js",
    title: "45. React.memo vs useMemo",
    analogy: "React.memo is deciding whether to even repaint a whole room; useMemo is deciding whether to recalculate one specific measurement inside that room.",
    explanation: "React.memo wraps a component, skipping its re-render if props are shallow-equal to last time. useMemo caches the result of an expensive calculation, recomputing only when its dependencies change.",
    answer: "React.memo operates at the component level, useMemo at the value level — I'd use memo to stop an expensive child from re-rendering unnecessarily, and useMemo to avoid recalculating something like a filtered/sorted list on every render."
  },
  {
    id: 46,
    category: "React.js",
    title: "46. Batching of state updates",
    analogy: "Instead of running to the store every time you need one ingredient, you make one list and go once.",
    explanation: "React groups multiple setState calls within the same event handler (and since React 18, even inside promises/timeouts) into a single re-render, instead of re-rendering after each call.",
    answer: "React batches multiple state updates in the same event into a single re-render for efficiency — which is also why you shouldn't rely on reading updated state immediately after calling setState, since it hasn't applied yet."
  },
  {
    id: 47,
    category: "React.js",
    title: "47. Custom hooks",
    analogy: "Writing a reusable recipe card instead of re-explaining the same cooking steps every time a dish needs them.",
    explanation: "Functions starting with use that extract and reuse stateful logic across components (useFetch, useDebounce), able to call other hooks internally.",
    answer: "Whenever I notice the same useState/useEffect pattern repeated across components, I extract it into a custom hook — it keeps components focused on rendering, not on repeating logic."
  },
  {
    id: 48,
    category: "React.js",
    title: "48. Lazy loading and code splitting",
    analogy: "Not packing your entire wardrobe for a weekend trip — you bring what you need now and can always send for the rest.",
    explanation: "Code splitting breaks the bundle into smaller chunks loaded on demand. React.lazy(() => import(\"./X\")) + <Suspense fallback={...}> loads a component's code only when it's actually rendered.",
    answer: "For routes or heavy components that aren't needed on initial load, I'd lazy-load them with React.lazy and Suspense — it keeps the initial bundle small and speeds up first paint."
  },
  {
    id: 49,
    category: "React.js",
    title: "49. useEffect vs useLayoutEffect",
    analogy: "useEffect is checking your reflection after you've already left the house; useLayoutEffect is checking it right before you walk out the door, so you can still fix something before anyone sees.",
    explanation: "useEffect runs asynchronously after the browser paints — fine for most side effects. useLayoutEffect runs synchronously before paint — needed when you must measure/mutate the DOM and want to avoid a visible flicker.",
    answer: "I default to useEffect for almost everything — data fetching, subscriptions. I only reach for useLayoutEffect when I need to measure or adjust the DOM before the browser paints, to avoid a visual flash."
  },
  {
    id: 50,
    category: "React.js",
    title: "50. Concurrent mode",
    analogy: "A chef who can pause chopping vegetables mid-task to answer an urgent customer question, then resume chopping right where they left off — instead of finishing the chop no matter what.",
    explanation: "Concurrent rendering (React 18+) lets React interrupt/pause/resume rendering work without blocking the main thread. useTransition marks updates as non-urgent; useDeferredValue defers a value's update — keeping urgent interactions (typing) responsive while expensive renders happen in the background.",
    answer: "Concurrent features let React prioritize — for example, keeping a text input responsive with useTransition while a large filtered list re-renders in the background at lower priority."
  },
  {
    id: 51,
    category: "React.js",
    title: "51. Virtual DOM",
    analogy: "Sketching a draft on scratch paper before committing changes to the final canvas — cheaper to compare and adjust drafts than to repaint the canvas every time.",
    explanation: "A lightweight in-memory JS representation of the real DOM. React renders to it, diffs it against the previous version, then applies only the minimal necessary changes to the actual DOM — since direct DOM manipulation is comparatively expensive.",
    answer: "The virtual DOM lets React batch and minimize actual DOM operations, which are expensive, by first computing the diff in memory and only touching the real DOM where something actually changed."
  },
  {
    id: 52,
    category: "React.js",
    title: "52. Server-Side Rendering (SSR)",
    analogy: "Handing a customer a fully-cooked meal the moment they sit down, instead of making them wait while you cook it in front of them.",
    explanation: "Render React components to HTML on the server (renderToString/renderToPipeableStream), send fully-formed HTML for a fast first paint and better SEO, then \"hydrate\" on the client to attach interactivity. Frameworks like Next.js handle this rather than doing it manually.",
    answer: "SSR sends pre-rendered HTML so users see content immediately instead of a blank page while JS loads — I'd typically use Next.js for this rather than hand-rolling renderToString, since it also handles routing and hydration cleanly."
  },
  {
    id: 53,
    category: "React.js",
    title: "53. Lifting state vs prop drilling",
    analogy: "Lifting state is moving a shared whiteboard to a room both teams can see; prop drilling is one person physically carrying a message through five rooms it doesn't need to stop in, just to reach the sixth.",
    explanation: "Lifting state up moves shared state to the nearest common parent so siblings can share it — a solution. Prop drilling passes props through components that don't need them just to reach a deep child — a problem, usually solved with Context or a state manager.",
    answer: "Lifting state is the fix, prop drilling is the symptom I'm trying to avoid — if I find myself drilling more than 2-3 levels, that's usually my signal to introduce Context instead."
  },
  {
    id: 54,
    category: "React.js",
    title: "54. Suspense",
    analogy: "A \"please wait, your table is being prepared\" sign instead of showing an empty half-set table.",
    explanation: "<Suspense fallback={...}> shows a fallback UI while children aren't ready — originally for lazy-loaded components, extended to data fetching in frameworks that support it.",
    answer: "Suspense lets me declaratively show a loading state while a component or its data isn't ready yet, instead of manually managing a loading boolean in state."
  },
  {
    id: 55,
    category: "React.js",
    title: "55. State management at scale (Redux, Context, Zustand)",
    analogy: "Context is a shared notice board (fine for occasional announcements); Redux is a fully audited company-wide system with a paper trail for every change (great at scale, more process); Zustand is a lightweight shared whiteboard your team can update quickly without much ceremony.",
    explanation: "Context suits low-frequency, app-wide data. Redux Toolkit suits complex, frequently-updated global state needing predictability and debuggability (time-travel, middleware) — more boilerplate, scales well with large teams. Zustand is a lighter, hook-based middle ground.",
    answer: "For simple, infrequently-changing global state like theme or auth, Context is enough. For complex state with frequent updates across a large team, I'd reach for Redux Toolkit for its predictability and devtools. Zustand's my pick when I want Redux-like structure without the boilerplate."
  },
  {
    id: 56,
    category: "React.js",
    title: "56. Hydration in SSR",
    analogy: "An actor stepping into a pre-built stage set and starting to perform, instead of building the set live in front of the audience.",
    explanation: "After the server sends pre-rendered HTML, React attaches event listeners and internal state to the existing DOM nodes rather than recreating them, making the page interactive without a full re-render.",
    answer: "Hydration is React attaching behavior to server-rendered HTML that's already on the page — the user sees content instantly, and interactivity kicks in a moment later without a visible re-render."
  },
  {
    id: 57,
    category: "React.js",
    title: "57. Securing a React frontend",
    analogy: "Not trusting a guest's word that they're on the list — you check again at the actual door (the backend), even if the front desk (frontend) already let them through.",
    explanation: "Sanitize any HTML you render (avoid dangerouslySetInnerHTML unless sanitized), never rely on client-side auth checks alone, store tokens carefully (httpOnly cookies over localStorage where feasible to reduce XSS exposure), keep dependencies updated, use CSP headers.",
    answer: "Frontend auth checks are UX, not security — the backend has to re-validate every request. Beyond that, I sanitize any rendered HTML to prevent XSS and prefer httpOnly cookies over localStorage for tokens where possible."
  },
  {
    id: 58,
    category: "React.js",
    title: "58. Error boundaries",
    analogy: "A circuit breaker — one faulty appliance (component) trips and shuts off, without taking down power to the whole house.",
    explanation: "Class components implementing componentDidCatch/getDerivedStateFromError that catch rendering errors in their child tree and show a fallback instead of crashing the whole app. They don't catch errors in event handlers or async code — those still need try/catch.",
    answer: "I wrap risky or third-party-heavy sections of the UI in error boundaries so a rendering failure shows a fallback instead of white-screening the entire app — though I know they don't catch errors inside event handlers or async code, which I handle separately."
  },
  {
    id: 59,
    category: "React.js",
    title: "59. React Router dynamic routes",
    analogy: "A hotel room number template — Room :number matches Room 101, Room 202, anything, and tells you which specific room to open.",
    explanation: "Define path segments with params, e.g. <Route path=\"/users/:id\" element={<User/>} />, and read them via useParams(). React Router matches the pattern and renders without a full page reload.",
    answer: "I define dynamic segments with :param syntax and pull them out with useParams() — for example resolving /users/:id to fetch and display a specific user's data."
  },
  {
    id: 60,
    category: "React.js",
    title: "60. Access control (auth-guard)",
    analogy: "A bouncer checking IDs at the entrance to a specific room, not just at the front door of the building.",
    explanation: "Wrap protected routes in a component checking auth state and redirecting unauthenticated users (<Navigate to=\"/login\" />), or conditionally render by role. This is UX-level only — the backend must enforce real authorization.",
    answer: "I implement route guards on the frontend for good UX — redirecting unauthenticated users before they even see a protected page — but I always treat that as a convenience layer, since the real enforcement has to happen server-side."
  },
  {
    id: 61,
    category: "React.js",
    title: "61. useReducer",
    analogy: "Instead of a dozen separate light switches for one room, one control panel that takes a specific command (\"dim,\" \"off,\" \"party mode\") and figures out the resulting state.",
    explanation: "useReducer(reducer, initialState) manages state via dispatched actions processed by a pure (state, action) => newState function. Best when state logic is complex — multiple related sub-values, transitions depending on previous state — and multiple useState calls start feeling tangled.",
    answer: "I switch from useState to useReducer once state updates start depending on each other or previous state in complex ways — it keeps the transition logic centralized and easier to reason about, similar to a mini-Redux for one component."
  },
  {
    id: 62,
    category: "React.js",
    title: "62. WebSocket / real-time data",
    analogy: "A phone line kept open for updates, instead of calling every few seconds to ask \"anything new?\"",
    explanation: "Open the connection inside a useEffect on mount, store incoming data in state to trigger re-renders, and clean up (socket.close()) on unmount to avoid leaks or duplicate connections.",
    answer: "I open the socket connection in a useEffect, update component state as messages arrive, and make sure to close the connection in the effect's cleanup function — otherwise re-mounts leave dangling connections."
  },
  {
    id: 63,
    category: "React.js",
    title: "63. Role of key in lists",
    analogy: "Name tags at a reunion — without them, if someone changes seats, you might mistake them for a totally different person.",
    explanation: "key gives each list item a stable identity across renders so React's diffing matches old and new items correctly, instead of potentially re-rendering the whole list. Use a stable unique ID — never array index if the list can reorder or filter, since that breaks identity tracking.",
    answer: "Keys let React track item identity across re-renders so it can correctly reorder, update, or remove specific items instead of the whole list. I avoid using array index as a key whenever the list can reorder or filter, since that causes subtle bugs with component state."
  },
  {
    id: 64,
    category: "React.js",
    title: "64. Compound components pattern",
    analogy: "A remote control with several buttons that all secretly talk to the same TV, even though you only interact with one button at a time.",
    explanation: "A design pattern where multiple components share implicit state (often via Context) while exposing a clean, declarative API — e.g. <Tabs><Tabs.List><Tabs.Tab/></Tabs.List></Tabs> — flexible composition without prop drilling.",
    answer: "It's how I'd design something like a Tabs component — several sub-components that implicitly share state through context, so the consumer gets a clean, declarative API without me having to prop-drill shared state manually."
  },
  {
    id: 65,
    category: "React.js",
    title: "65. React DevTools internals",
    analogy: "A doctor using an X-ray machine that the patient's body was built to be compatible with, rather than guessing from outside.",
    explanation: "React exposes a global hook (__REACT_DEVTOOLS_GLOBAL_HOOK__) that the DevTools extension connects to, letting it inspect the internal fiber tree — component hierarchy, props/state, render timings — without React needing special knowledge of DevTools.",
    answer: "DevTools hooks into a global object React itself exposes to introspect the fiber tree — that's how it can show live component state and profiling data without React and DevTools being tightly coupled."
  },
  {
    id: 66,
    category: "React.js",
    title: "66. StrictMode",
    analogy: "A fire drill — intentionally triggering things twice to make sure your building can actually handle it safely.",
    explanation: "<React.StrictMode> is dev-only and intentionally double-invokes certain functions (renders, some effects) to surface side effects that shouldn't exist, and warns about deprecated patterns. No effect in production builds.",
    answer: "StrictMode is a development-only tool that double-invokes certain functions to help me catch impure renders or side effects that shouldn't be there — it has zero impact on the production build, so there's no reason not to use it."
  },
  {
    id: 67,
    category: "React.js",
    title: "67. Theme switching",
    analogy: "A single dimmer switch (Context + CSS variables) controlling the whole house's lighting mood, instead of manually repainting every wall.",
    explanation: "Store current theme in Context, toggle via a function updating state and persisting to localStorage, and consume it wherever needed — often paired with CSS variables so switching is just swapping a class/attribute on the root element.",
    answer: "I'd store the theme in Context, persist the choice to localStorage, and drive the actual styling with CSS variables — so switching themes is just toggling a root-level class, not re-styling every component individually."
  },
  {
    id: 68,
    category: "React.js",
    title: "68. Testing React components",
    analogy: "Testing a vending machine by pressing its buttons and checking what comes out, not by opening it up and inspecting the wiring.",
    explanation: "Jest is the test runner/assertion library; React Testing Library (RTL) renders components and queries/interacts with them the way a user would (getByRole, userEvent), asserting on rendered output rather than internal implementation.",
    answer: "I write tests from the user's perspective with RTL — querying by role or text and simulating real interactions — rather than testing implementation details like internal state, since that keeps tests resilient to refactors."
  },
  {
    id: 69,
    category: "React.js",
    title: "69. Higher-Order Components (HOC)",
    analogy: "A gift-wrapping service — you hand over a component, it comes back wrapped with extra functionality, looking a bit different on the outside but the core is the same.",
    explanation: "A function taking a component and returning a new enhanced one: const withAuth = (Component) => (props) => isAuth ? <Component {...props}/> : <Redirect/>. Shares cross-cutting logic, though largely superseded by custom hooks in modern React.",
    answer: "HOCs were the classic way to share logic like auth-gating across components. I'd reach for a custom hook instead in modern code — cleaner composition, no wrapper-component nesting — but I understand HOCs since they still show up in older codebases."
  },
  {
    id: 70,
    category: "React.js",
    title: "70. forwardRef",
    analogy: "A relay baton passed not just between runners on the team you can see, but handed directly to a specific runner deep inside — bypassing everyone in between.",
    explanation: "Lets a component pass a ref it receives through to one of its own child DOM nodes/components, since refs aren't passed via normal props. Common for reusable input components where the parent needs direct DOM access (e.g. .focus()).",
    answer: "If I build a reusable input wrapper and the parent needs to call .focus() on the actual DOM input, I'd use forwardRef to pass that ref through — since refs don't flow through props like other data does."
  },

  // Node.js (71-90)
  {
    id: 71,
    category: "Node.js",
    title: "71. Event loop",
    analogy: "One waiter (single thread) serving many tables — they don't stand at one table waiting for food to cook; they take the next order and come back when that dish is ready.",
    explanation: "Node is single-threaded for JS but handles I/O asynchronously via libuv. The event loop cycles through phases (timers → pending callbacks → poll → check → close), picking up completed async operations and running their callbacks — letting Node serve thousands of concurrent connections without blocking.",
    answer: "The event loop is what lets a single-threaded runtime handle massive concurrency — I/O is delegated out, and the loop picks up completed work and runs callbacks, rather than blocking the thread waiting on each operation."
  },
  {
    id: 72,
    category: "Node.js",
    title: "72. process.nextTick() vs setImmediate()",
    analogy: "nextTick is \"do this literally right now, before you do anything else\"; setImmediate is \"do this on your next round, after you've handled the current batch.\"",
    explanation: "process.nextTick() runs before the event loop continues to its next phase — highest priority, can starve I/O if overused. setImmediate() runs in the \"check\" phase of the next event loop iteration.",
    answer: "nextTick callbacks run before the event loop proceeds at all, while setImmediate waits for the next loop iteration — I'd be cautious overusing nextTick since it can delay I/O if chained repeatedly."
  },
  {
    id: 73,
    category: "Node.js",
    title: "73. Asynchronous I/O",
    analogy: "Dropping off dry cleaning and going about your day instead of standing there watching it get cleaned.",
    explanation: "I/O operations are delegated to the OS or libuv's thread pool, freeing the main thread. When the operation completes, its callback/promise resolution is queued back onto the event loop.",
    answer: "Async I/O means the main thread isn't blocked waiting on disk or network operations — it delegates the work and picks the result back up via the event loop once it's ready."
  },
  {
    id: 74,
    category: "Node.js",
    title: "74. Streams",
    analogy: "Drinking from a hose in sips, instead of trying to fill and carry an entire swimming pool in your arms.",
    explanation: "Streams process data in chunks instead of loading everything into memory at once — good for large files/network data. Types: Readable, Writable, Duplex, Transform.",
    answer: "For large files or data I don't need entirely in memory at once, I use streams and pipe them — like reading a large CSV and piping it through a transform straight to the response, without ever holding the whole file in memory."
  },
  {
    id: 75,
    category: "Node.js",
    title: "75. Clustering",
    analogy: "Opening multiple checkout lanes at a store instead of forcing everyone through one register.",
    explanation: "The cluster module forks multiple worker processes (typically one per CPU core), each with its own event loop, sharing the same server port. The OS/master load-balances connections across workers, letting a single-threaded app use multi-core machines. PM2 handles this more conveniently in production.",
    answer: "Node itself is single-threaded, so to use all CPU cores I'd cluster — spinning up one worker process per core, load-balanced across the same port. In practice I'd let PM2 manage that rather than hand-rolling the cluster module."
  },
  {
    id: 76,
    category: "Node.js",
    title: "76. Caching layer",
    analogy: "Keeping frequently-asked-for answers on a sticky note by your desk, instead of looking them up from scratch every single time.",
    explanation: "Redis for shared/distributed caching (or in-process Map/node-cache for a single instance), caching expensive DB results with a TTL, and invalidating/updating on writes to avoid stale data.",
    answer: "I'd use Redis as a shared cache in front of expensive or frequently-read queries, with a sensible TTL, and invalidate specific keys on writes so I'm not serving stale data indefinitely."
  },
  {
    id: 77,
    category: "Node.js",
    title: "77. Large file uploads",
    analogy: "Pouring water through a hose directly into a tank, instead of filling buckets by hand and carrying each one over.",
    explanation: "Stream the upload directly to disk/cloud storage instead of buffering the whole file in memory (multer with disk storage, or streaming straight to S3), enforce size limits, consider chunked/resumable uploads for very large files.",
    answer: "For large uploads I'd stream directly to storage rather than buffering the whole file in memory, and enforce size limits up front — for very large files I'd look at chunked, resumable uploads."
  },
  {
    id: 78,
    category: "Node.js",
    title: "78. Child processes",
    analogy: "Hiring a subcontractor for a job outside your own skill set, instead of trying to do everything yourself.",
    explanation: "The child_process module (spawn, exec, fork) runs separate OS processes — for CPU-heavy tasks, shell commands, or spawning other Node scripts that communicate via IPC.",
    answer: "For CPU-intensive work that would otherwise block the event loop, I'd offload it to a child process — keeping the main process free to keep handling I/O."
  },
  {
    id: 79,
    category: "Node.js",
    title: "79. Buffers",
    analogy: "A shipping container for raw goods, versus a neatly labeled letter (a string) — buffers hold raw bytes, not formatted text.",
    explanation: "Buffer is a fixed-size chunk of raw binary data, used with streams, file I/O, or network protocols needing byte-level handling — unlike JS strings, which are UTF-16 and unsuitable for arbitrary binary data.",
    answer: "Buffers give me a way to work with raw binary data directly — necessary anywhere I'm dealing with files or network protocols where treating data as a UTF-16 string wouldn't be safe or correct."
  },
  {
    id: 80,
    category: "Node.js",
    title: "80. Monitoring/debugging performance",
    analogy: "A mechanic hooking up a diagnostic scanner instead of guessing what's wrong from the sound of the engine.",
    explanation: "--inspect with Chrome DevTools for CPU/memory profiling, process.hrtime/console.time for quick timing, APM tools (New Relic, Datadog) in production, clinic.js for flamegraphs.",
    answer: "For a quick local check I'd use --inspect with Chrome DevTools to profile CPU and memory. In production I'd rely on an APM tool for continuous visibility rather than manual profiling."
  },
  {
    id: 81,
    category: "Node.js",
    title: "81. Worker threads",
    analogy: "Finally getting a second pair of hands in the kitchen, instead of one cook trying to do prep and cooking simultaneously.",
    explanation: "worker_threads runs JS in true parallel threads (unlike cluster, can share memory via SharedArrayBuffer) — use for CPU-intensive work (image processing, heavy computation) that would otherwise block the single event loop.",
    answer: "For genuinely CPU-bound work — like image processing — I'd use worker threads rather than clustering, since they run in true parallel and can share memory, keeping the main event loop free for I/O."
  },
  {
    id: 82,
    category: "Node.js",
    title: "82. Securing a Node.js application",
    analogy: "Locking every door, not just the front one — validation, secrets, dependencies, transport, all covered.",
    explanation: "Validate/sanitize input, parameterized queries, keep dependencies updated (npm audit), secrets in environment variables, HTTPS, rate limiting + security headers, hash passwords (bcrypt), least-privilege DB credentials.",
    answer: "Security isn't one thing — I'd cover input validation, dependency hygiene with npm audit, secrets kept out of code, password hashing with bcrypt, and least-privilege database credentials, so no single gap compromises the whole system."
  },
  {
    id: 83,
    category: "Node.js",
    title: "83. Managing environment variables",
    analogy: "Keeping your house keys in a safe, not taped under the doormat where anyone can find them.",
    explanation: ".env files (via dotenv) for local dev, kept out of version control, and the hosting platform's secret manager (Vercel/AWS Secrets Manager/Heroku config vars) in production.",
    answer: "Locally I use .env files excluded from git; in production I rely on the platform's own secret manager rather than committing or hardcoding secrets anywhere in the codebase."
  },
  {
    id: 84,
    category: "Node.js",
    title: "84. CommonJS vs ES Modules",
    analogy: "CommonJS is an older phone system that only handles one call at a time as it comes; ES Modules is the modern system built for the current standard, with more features.",
    explanation: "CommonJS (require/module.exports) is synchronous, Node's original system. ES Modules (import/export) are the JS standard, support static analysis (tree-shaking) and top-level await. Node supports both, distinguished by .cjs/.mjs or \"type\" in package.json.",
    answer: "CommonJS is synchronous and Node-specific; ES Modules are the language standard and enable things like tree-shaking and top-level await. Most new projects I'd default to ESM unless a dependency forces CommonJS."
  },
  {
    id: 85,
    category: "Node.js",
    title: "85. Rate limiting",
    analogy: "A bouncer only letting a certain number of people in per minute, no matter how many show up at once.",
    explanation: "express-rate-limit (in-memory or Redis-backed for multi-instance apps) caps requests per IP/user within a time window, returning 429 Too Many Requests once exceeded.",
    answer: "I'd use express-rate-limit, backed by Redis if running multiple instances so the limit is shared across servers rather than reset per instance — protecting against abuse and brute-force attempts."
  },
  {
    id: 86,
    category: "Node.js",
    title: "86. JWT authentication",
    analogy: "A stamped wristband at a concert — once verified at the entrance, you don't need to show ID again at every stage, just flash the wristband.",
    explanation: "On login, verify credentials, sign a JWT (jwt.sign(payload, secret, {expiresIn})) with minimal user info, send to the client. Subsequent requests are verified by middleware (jwt.verify) from the Authorization header, attaching the decoded user to req.user.",
    answer: "After verifying credentials, I sign a JWT with minimal claims and a short expiry, then verify it in an auth middleware on protected routes — attaching the decoded user to req.user so downstream handlers don't need to re-verify."
  },
  {
    id: 87,
    category: "Node.js",
    title: "87. Dependency injection",
    analogy: "A restaurant getting ingredients delivered rather than growing everything itself — easier to swap suppliers (mocks) for testing.",
    explanation: "Dependencies are passed in from outside (constructor, function params, or a DI container) instead of a module creating its own — making code easier to test and reconfigure. Node has no built-in DI; NestJS provides it natively, or it's done manually.",
    answer: "Rather than a module instantiating its own dependencies, I pass them in — which makes unit testing much easier since I can substitute a mock instead of the real dependency. NestJS builds this in natively; in plain Express I'd wire it manually."
  },
  {
    id: 88,
    category: "Node.js",
    title: "88. fs/promises",
    analogy: "Switching from a walkie-talkie where you wait for a callback voice message, to a phone call you can just wait on directly.",
    explanation: "A promise-based version of fs (fs.promises), letting you use async/await for file operations instead of callback-style APIs — cleaner error handling and flow.",
    answer: "I'd use fs/promises over the callback-based fs API so file operations fit cleanly into async/await flow, with normal try/catch error handling instead of nested callbacks."
  },
  {
    id: 89,
    category: "Node.js",
    title: "89. Preventing memory leaks",
    analogy: "Turning off lights and appliances you're not using, instead of letting them silently run up the bill forever.",
    explanation: "Remove event listeners/timers when no longer needed, avoid unbounded caches/arrays, watch closures holding references to large objects, avoid accumulating globals, use heap snapshots to spot growing retained memory.",
    answer: "Common culprits are event listeners or timers that are never cleaned up, and unbounded in-memory caches. I'd use heap snapshots in Chrome DevTools to actually confirm what's being retained rather than guessing."
  },
  {
    id: 90,
    category: "Node.js",
    title: "90. Logging and metrics",
    analogy: "A car's dashboard combined with a black-box flight recorder — real-time gauges plus a detailed history to review after the fact.",
    explanation: "Structured logger (winston/pino) with log levels, JSON output for aggregation (ELK, Datadog), request IDs for tracing, metrics (request counts, latency, error rates) via prom-client for Prometheus/Grafana.",
    answer: "I'd combine structured, leveled logging with request-ID tracing for debugging individual requests, plus exposed metrics like latency and error rate for dashboards and alerting — logs tell me what happened, metrics tell me when something's wrong."
  },

  // System Design / DevOps (91-100)
  {
    id: 91,
    category: "System Design & DevOps",
    title: "91. Designing a scalable MERN e-commerce platform",
    analogy: "A well-run restaurant — front-of-house (React) is separate from the kitchen (API), the kitchen has organized stations (services), a pantry that's quick to grab from (cache), and extra staff can be added when it's busy (horizontal scaling).",
    explanation: "React frontend (SSR via Next.js for SEO on product pages), Express/Node API behind a load balancer, MongoDB with proper indexing/sharding for products & orders, Redis for hot-data caching, a message queue for async work (emails, order processing), CDN for static assets, horizontally-scaled stateless API servers.",
    answer: "I'd separate the frontend, API, and data layers so each can scale independently — SSR for SEO-critical product pages, Redis caching for hot reads, a queue for anything that doesn't need to happen synchronously like order emails, and stateless API servers behind a load balancer so I can scale horizontally under load."
  },
  {
    id: 92,
    category: "System Design & DevOps",
    title: "92. Deploying a MERN app",
    analogy: "Shipping the storefront (frontend) to a fast local delivery network (CDN), while the warehouse and staff (backend) live wherever makes sense to operate.",
    explanation: "Frontend typically to Vercel/Netlify for CDN-backed static hosting; backend to Heroku, Render, or AWS; MongoDB via Atlas. Environment variables configured per platform, build step for frontend, process manager/container orchestration for backend.",
    answer: "I'd deploy the React frontend to Vercel for CDN-backed hosting and automatic builds, the Express backend to something like Render or AWS, and use Atlas rather than self-hosting MongoDB — keeping infra concerns separate from application code."
  },
  {
    id: 93,
    category: "System Design & DevOps",
    title: "93. CI/CD for a MERN app",
    analogy: "An assembly line with a quality inspector at every stage — nothing moves forward until it passes, and once it does, it ships automatically.",
    explanation: "CI runs tests/lint/build automatically on every push; CD automatically ships passing builds to staging/production. GitHub Actions workflow running npm test/npm run build on PRs, deploying on merge to main.",
    answer: "I'd set up a GitHub Actions workflow that runs tests and lint on every pull request, and automatically deploys on merge to main — so nothing reaches production without passing the same checks every time."
  },
  {
    id: 94,
    category: "System Design & DevOps",
    title: "94. Managing environment configurations",
    analogy: "Having separate keysets for your house, your office, and a friend's place you're watching — you never want the wrong key working in the wrong door.",
    explanation: "Separate config per environment (dev/staging/production) — different DB URIs, API keys, log levels — loaded via NODE_ENV, never sharing production secrets with lower environments, config kept out of source control.",
    answer: "I keep strictly separate configs per environment, loaded via NODE_ENV, and make sure production credentials never leak into staging or dev configs — those are different trust boundaries."
  },
  {
    id: 95,
    category: "System Design & DevOps",
    title: "95. Logging and monitoring in production",
    analogy: "A hospital's monitoring room — vitals on a live dashboard, alarms if something crosses a threshold, and full charts to review afterward.",
    explanation: "Centralized structured logging (JSON shipped to Datadog/ELK), error tracking (Sentry) with stack traces and context, uptime/health-check monitoring, dashboards for key metrics with alerting on thresholds.",
    answer: "I'd combine centralized structured logging, an error tracker like Sentry for exceptions with full context, and dashboards with alerting on key metrics like error rate and latency — so I find out about problems from an alert, not from a user complaint."
  },
  {
    id: 96,
    category: "System Design & DevOps",
    title: "96. Role-based access control (RBAC)",
    analogy: "Different keycards for staff, managers, and admins in a building — each opens exactly the doors it's meant to, nothing more.",
    explanation: "Assign each user a role (or roles) stored in DB/JWT, define what each role can do, check req.user.role against required permissions before executing sensitive actions — enforced server-side.",
    answer: "I'd define roles and their allowed actions explicitly, attach the role to the auth token, and enforce it in middleware on every sensitive route — always server-side, since client-side role checks are just UX, not real security."
  },
  {
    id: 97,
    category: "System Design & DevOps",
    title: "97. Ensuring RESTful APIs",
    analogy: "A well-labeled filing cabinet — drawers are named after what's inside (nouns/resources), and what you do to them (verbs) is separate and predictable.",
    explanation: "Nouns for resources, HTTP verbs for actions (GET /users, POST /users, PATCH /users/:id, DELETE /users/:id), correct status codes, statelessness (auth via tokens, not server sessions), consistent resource-based URL structure.",
    answer: "I design around resources, not actions — nouns in the URL, verbs as HTTP methods, correct status codes for outcomes, and statelessness so any server can handle any request without shared session state."
  },
  {
    id: 98,
    category: "System Design & DevOps",
    title: "98. Monolithic vs microservice architecture",
    analogy: "One big general store doing everything under one roof (monolith) versus a strip mall of specialized shops that each handle their own inventory but need coordination between them (microservices).",
    explanation: "Monolithic — entire app is one deployable unit, simpler to build/deploy initially but harder to scale specific parts independently. Microservices — independently deployable services communicating over APIs/queues, better independent scaling and team autonomy, but adds operational complexity.",
    answer: "I'd start with a monolith for a new product — it's simpler to build, deploy, and reason about early on — and only split into microservices once specific parts genuinely need independent scaling or separate team ownership, since that split adds real operational complexity."
  },
  {
    id: 99,
    category: "System Design & DevOps",
    title: "99. API versioning",
    analogy: "Releasing \"Season 2\" of a show under a new label, while Season 1 still plays for anyone still watching it, until you're ready to retire it.",
    explanation: "Version in the URL (/api/v1/users) is most common and explicit; header-based versioning (Accept: application/vnd.myapp.v2+json) is an alternative for cleaner URLs. Maintain backward compatibility while rolling out a new version, deprecate old versions with a clear timeline.",
    answer: "I'd version explicitly in the URL — it's the most discoverable approach for API consumers — and maintain the previous version in parallel with a clear deprecation timeline, rather than breaking existing clients overnight."
  },
  {
    id: 100,
    category: "System Design & DevOps",
    title: "100. Scaling a database with a growing user base",
    analogy: "First you get a bigger fridge (vertical scaling), then you add helpers who remember where things are without checking the fridge every time (caching), and eventually you open a second store instead of one giant overloaded one (sharding).",
    explanation: "Start with vertical scaling and read replicas for read-heavy load, add indexing/query optimization, introduce Redis caching to offload the DB, then horizontal scaling (sharding) once a single node can't keep up — shard key chosen to match access patterns.",
    answer: "I'd scale in stages — first vertical scaling and read replicas, then caching to offload repeated reads, and only move to sharding once a single primary genuinely can't keep up — since sharding adds real complexity I wouldn't take on prematurely."
  }
];

module.exports = seedQuestions;
