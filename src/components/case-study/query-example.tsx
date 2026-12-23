import { Fragment } from "react"

import { ViewSwitch } from "@/components/shared/view-switch"
import { cn } from "@/lib/utils"

const VERSIONS = [
    {
        id: "before",
        name: "Before",
        summary: "One query per row, and a function on the filtered column",
        shownWhenChecked: "group-has-[[value=before]:checked]:block",
        sql: `SELECT s.ShipmentId, s.ReferenceNo, s.CustomerId
FROM dbo.Shipments AS s
WHERE CONVERT(char(7), s.ArrivedAt, 120) = '2026-03';

-- Then once for every shipment in the result:
SELECT COALESCE(SUM(d.Amount), 0) AS DebtAmount
FROM dbo.DebtEntries AS d
WHERE d.CustomerId = @CustomerId AND d.ReferenceNo = @ReferenceNo;`,
    },
    {
        id: "after",
        name: "After",
        summary: "One set-based query, a range filter, and covering indexes",
        shownWhenChecked: "group-has-[[value=after]:checked]:block",
        sql: `CREATE INDEX IX_Shipments_ArrivedAt
    ON dbo.Shipments (ArrivedAt) INCLUDE (ReferenceNo, CustomerId);

CREATE INDEX IX_DebtEntries_Customer_Reference
    ON dbo.DebtEntries (CustomerId, ReferenceNo) INCLUDE (Amount);

SELECT s.ShipmentId, s.ReferenceNo, s.CustomerId,
       COALESCE(SUM(d.Amount), 0) AS DebtAmount
FROM dbo.Shipments AS s
LEFT JOIN dbo.DebtEntries AS d
    ON d.CustomerId = s.CustomerId AND d.ReferenceNo = s.ReferenceNo
WHERE s.ArrivedAt >= '20260301' AND s.ArrivedAt < '20260401'
GROUP BY s.ShipmentId, s.ReferenceNo, s.CustomerId;`,
    },
]

const NOTES: { text: string; code?: string }[][] = [
    [{ text: "One round trip replaces one query per shipment." }],
    [
        { text: "A range on ", code: "ArrivedAt" },
        { text: " lets SQL Server seek an index. A function on the column prevents that." },
    ],
    [
        { text: "The indexes contain every column the query reads, so it does not have to look up the full rows. ", code: "ShipmentId" },
        { text: " is the clustered key, so it is already part of the first index." },
    ],
]

// Two versions of an invented query. CSS alone shows the checked one, so the switch also works without JavaScript.
export function QueryExample() {
    return (
        <div className="group mt-6">
            <ViewSwitch legend="Query" name="query-version" options={VERSIONS} className="gap-7" />
            {VERSIONS.map(({ id, name, summary, shownWhenChecked, sql }) => (
                <div key={id} className={cn("mt-5 hidden", shownWhenChecked)}>
                    <p className="font-medium">{summary}</p>
                    <figure className="mt-3 rounded-lg border border-border bg-card">
                        <figcaption className="border-b border-border px-4 py-3 text-sm text-muted-foreground sm:px-5">
                            Illustrative example. The tables and queries are invented, not production code.
                        </figcaption>
                        <pre
                            tabIndex={0}
                            role="region"
                            aria-label={`SQL, ${name.toLowerCase()}`}
                            className="overflow-x-auto p-4 font-mono text-sm leading-relaxed -outline-offset-2 sm:p-5"
                        >
                            <code>{highlight(sql)}</code>
                        </pre>
                    </figure>
                </div>
            ))}
            {/* The notes compare the two versions, so they stay visible with either of them. */}
            <h4 className="mt-6 font-medium">What changed</h4>
            <ul className="mt-2 max-w-[42rem] list-disc space-y-2 pl-5 text-pretty marker:text-muted-foreground">
                {NOTES.map((note) => (
                    <li key={note[0].text}>
                        {note.map(({ text, code }) => (
                            <Fragment key={text}>
                                {text}
                                {code && <code className="font-mono text-[0.9em]">{code}</code>}
                            </Fragment>
                        ))}
                    </li>
                ))}
            </ul>
        </div>
    )
}

// In this order: comments, values, keywords.
const TOKENS =
    /(--.*)|('[^']*'|@\w+)|(\b(?:SELECT|FROM|WHERE|AND|AS|LEFT|JOIN|ON|GROUP|BY|CREATE|INDEX|INCLUDE|CONVERT|COALESCE|SUM)\b)/g
const TOKEN_STYLES = ["text-muted-foreground", "text-primary", "font-semibold"]

// Enough for the two queries above, so no highlighting library is needed.
function highlight(sql: string) {
    const parts: React.ReactNode[] = []
    let end = 0
    for (const match of sql.matchAll(TOKENS)) {
        const [token, ...groups] = match
        parts.push(sql.slice(end, match.index))
        parts.push(
            <span key={match.index} className={TOKEN_STYLES[groups.findIndex((group) => group !== undefined)]}>
                {token}
            </span>
        )
        end = match.index + token.length
    }
    parts.push(sql.slice(end))
    return parts
}
