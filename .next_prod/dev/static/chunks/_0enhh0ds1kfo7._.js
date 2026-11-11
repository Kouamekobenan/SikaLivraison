(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/(client)/historique/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HistoriquePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$mock$2d$orders$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/mock-orders.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$config$2f$order$2d$status$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/config/order-status.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$format$2d$xof$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils/format-xof.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
function HistoriquePage() {
    _s();
    const [filter, setFilter] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"]("ALL");
    const filteredOrders = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$mock$2d$orders$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_ORDERS"].filter((order)=>{
        if (filter === "ACTIVE") return order.status !== "DELIVERED" && order.status !== "CANCELLED";
        if (filter === "DONE") return order.status === "DELIVERED";
        return true;
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "container max-w-3xl mx-auto px-4 py-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-2xl sm:text-3xl font-extrabold text-[#1C1814]",
                                children: "Historique des courses"
                            }, void 0, false, {
                                fileName: "[project]/app/(client)/historique/page.tsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-[#5C5343] mt-0.5",
                                children: "Retrouvez tous vos envois et réceptions à Abidjan."
                            }, void 0, false, {
                                fileName: "[project]/app/(client)/historique/page.tsx",
                                lineNumber: 27,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/(client)/historique/page.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "inline-flex p-1 bg-white border border-[#E8DEC9] rounded-xl text-xs font-bold text-[#5C5343]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setFilter("ALL"),
                                className: `px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${filter === "ALL" ? "bg-[#FA7410] text-[#1C1814]" : "hover:text-[#1C1814]"}`,
                                children: "Toutes"
                            }, void 0, false, {
                                fileName: "[project]/app/(client)/historique/page.tsx",
                                lineNumber: 34,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setFilter("ACTIVE"),
                                className: `px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${filter === "ACTIVE" ? "bg-[#FA7410] text-[#1C1814]" : "hover:text-[#1C1814]"}`,
                                children: "En cours"
                            }, void 0, false, {
                                fileName: "[project]/app/(client)/historique/page.tsx",
                                lineNumber: 42,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setFilter("DONE"),
                                className: `px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${filter === "DONE" ? "bg-[#FA7410] text-[#1C1814]" : "hover:text-[#1C1814]"}`,
                                children: "Livrées"
                            }, void 0, false, {
                                fileName: "[project]/app/(client)/historique/page.tsx",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/(client)/historique/page.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/(client)/historique/page.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-4",
                children: filteredOrders.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white rounded-2xl p-8 border border-[#E8DEC9] text-center text-xs text-[#5C5343]",
                    children: "Aucune course trouvée dans cette catégorie."
                }, void 0, false, {
                    fileName: "[project]/app/(client)/historique/page.tsx",
                    lineNumber: 63,
                    columnNumber: 11
                }, this) : filteredOrders.map((order)=>{
                    const statusMeta = __TURBOPACK__imported__module__$5b$project$5d2f$config$2f$order$2d$status$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ORDER_STATUS_CONFIG"][order.status];
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: `/suivi/${order.trackingNumber}`,
                        className: "block bg-white rounded-2xl p-5 border border-[#E8DEC9] hover:border-[#FA7410] transition-all shadow-sm group",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between gap-2 mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-extrabold text-sm text-[#1C1814]",
                                                children: order.trackingNumber
                                            }, void 0, false, {
                                                fileName: "[project]/app/(client)/historique/page.tsx",
                                                lineNumber: 77,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs text-[#7D725E]",
                                                children: new Date(order.createdAt).toLocaleDateString("fr-CI", {
                                                    day: "numeric",
                                                    month: "short",
                                                    hour: "2-digit",
                                                    minute: "2-digit"
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/app/(client)/historique/page.tsx",
                                                lineNumber: 80,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/(client)/historique/page.tsx",
                                        lineNumber: 76,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                        variant: order.status === "DELIVERED" ? "success" : "warning",
                                        children: statusMeta.label
                                    }, void 0, false, {
                                        fileName: "[project]/app/(client)/historique/page.tsx",
                                        lineNumber: 89,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/(client)/historique/page.tsx",
                                lineNumber: 75,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-bold text-[#1C1814] mb-2",
                                children: order.packageDetails.title
                            }, void 0, false, {
                                fileName: "[project]/app/(client)/historique/page.tsx",
                                lineNumber: 94,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between text-xs text-[#5C5343] pt-2 border-t border-[#E8DEC9]/50",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            order.pickup.commune,
                                            " ➔ ",
                                            order.dropoff.commune
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/(client)/historique/page.tsx",
                                        lineNumber: 99,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-extrabold text-[#DE5E06]",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$format$2d$xof$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatXOF"])(order.pricing.priceXOF)
                                            }, void 0, false, {
                                                fileName: "[project]/app/(client)/historique/page.tsx",
                                                lineNumber: 103,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                className: "w-4 h-4 text-[#7D725E] group-hover:text-[#DE5E06] transition-colors"
                                            }, void 0, false, {
                                                fileName: "[project]/app/(client)/historique/page.tsx",
                                                lineNumber: 106,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/(client)/historique/page.tsx",
                                        lineNumber: 102,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/(client)/historique/page.tsx",
                                lineNumber: 98,
                                columnNumber: 17
                            }, this)
                        ]
                    }, order.id, true, {
                        fileName: "[project]/app/(client)/historique/page.tsx",
                        lineNumber: 70,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/app/(client)/historique/page.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/(client)/historique/page.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
_s(HistoriquePage, "f2eOXn5VOakyxgKqcdlM4V0AB+Q=");
_c = HistoriquePage;
var _c;
__turbopack_context__.k.register(_c, "HistoriquePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/badge.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Badge",
    ()=>Badge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils/cn.ts [app-client] (ecmascript)");
;
;
function Badge({ className, variant = "default", children, ...props }) {
    const variants = {
        default: "bg-[#FFF4EA] text-[#DE5E06] border-[#FFA865]",
        success: "bg-[#E4F4EA] text-[#2E8B57] border-[#A3D9B5]",
        warning: "bg-[#FFF3D6] text-[#C98A00] border-[#FFE199]",
        danger: "bg-[#FDE8E8] text-[#D64545] border-[#F8B4B4]",
        info: "bg-[#E3EEF9] text-[#2F6FB3] border-[#B5D3F2]",
        neutral: "bg-[#F4ECDB] text-[#5C5343] border-[#E8DEC9]"
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border", variants[variant], className),
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ui/badge.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_c = Badge;
var _c;
__turbopack_context__.k.register(_c, "Badge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/config/order-status.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ORDER_STATUS_CONFIG",
    ()=>ORDER_STATUS_CONFIG
]);
const ORDER_STATUS_CONFIG = {
    PENDING: {
        label: "Recherche de livreur",
        description: "Votre commande est transmise aux livreurs disponibles à proximité",
        color: "bg-amber-100 text-amber-800 border-amber-300",
        step: 1
    },
    ASSIGNED: {
        label: "Livreur assigné",
        description: "Un livreur a pris en charge votre mission",
        color: "bg-blue-100 text-blue-800 border-blue-300",
        step: 2
    },
    PICKUP_IN_PROGRESS: {
        label: "En route vers l'enlèvement",
        description: "Le livreur se rend à l'adresse de récupération du produit",
        color: "bg-indigo-100 text-indigo-800 border-indigo-300",
        step: 3
    },
    PICKED_UP: {
        label: "Colis récupéré",
        description: "Le produit a été récupéré avec succès",
        color: "bg-purple-100 text-purple-800 border-purple-300",
        step: 4
    },
    DELIVERY_IN_PROGRESS: {
        label: "En route vers le destinataire",
        description: "Le livreur fait route vers le point de livraison",
        color: "bg-orange-100 text-orange-800 border-orange-300",
        step: 5
    },
    DELIVERED: {
        label: "Livré",
        description: "Le colis a été remis contre le code de sécurité",
        color: "bg-emerald-100 text-emerald-800 border-emerald-300",
        step: 6
    },
    CANCELLED: {
        label: "Annulée",
        description: "La livraison a été annulée",
        color: "bg-rose-100 text-rose-800 border-rose-300",
        step: 0
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/data/mock-orders.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MOCK_ORDERS",
    ()=>MOCK_ORDERS
]);
const MOCK_ORDERS = [
    {
        id: "ord-001",
        trackingNumber: "FLV-8241",
        category: "colis",
        status: "DELIVERY_IN_PROGRESS",
        customerId: "usr-1",
        customerName: "Kouamé Jean",
        customerPhone: "+225 07 48 92 10 11",
        pickup: {
            address: "Boutique Wax Élégance, Rue des Jardins",
            commune: "Cocody",
            quartier: "Deux-Plateaux",
            landmark: "En face de la pharmacie des 2 Plateaux",
            contactName: "Aïcha Diallo",
            contactPhone: "+225 05 12 34 56 78",
            instructions: "Demander le colis emballé kraft bleu"
        },
        dropoff: {
            address: "Résidence Les Orchidées, Bâtiment B, Appt 12",
            commune: "Marcory",
            quartier: "Zone 4",
            landmark: "Après le supermarché Prima, portail blanc",
            contactName: "Marc Banny",
            contactPhone: "+225 07 98 76 54 32",
            instructions: "Sonner à l'interphone 12B"
        },
        packageDetails: {
            title: "Robe sur mesure et accessoires",
            description: "Colis prêt, fragile",
            isFragile: true,
            urgent: true
        },
        rider: {
            id: "rid-1",
            name: "Ibrahim Koné",
            phone: "+225 07 01 02 03 04",
            vehicleType: "MOTO",
            plateNumber: "8472 HF 01",
            rating: 4.9,
            completedDeliveries: 342,
            isOnline: true
        },
        pricing: {
            distanceKm: 8.4,
            estimatedMinutes: 22,
            priceXOF: 2500
        },
        payment: {
            method: "CASH",
            status: "PENDING",
            amount: 2500,
            deliveryFee: 2500
        },
        deliveryCode: "4921",
        createdAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString()
    },
    {
        id: "ord-002",
        trackingNumber: "FLV-6130",
        category: "repas",
        status: "PICKUP_IN_PROGRESS",
        customerId: "usr-2",
        customerName: "Fatou Traoré",
        customerPhone: "+225 01 23 45 67 89",
        pickup: {
            address: "Chez Tantie Alice, Allée des Maquis",
            commune: "Yopougon",
            quartier: "Niangon",
            landmark: "À côté du carrefour Lubafrique",
            contactName: "Tantie Alice",
            contactPhone: "+225 07 11 22 33 44",
            instructions: "Plat chaud d'attiéké poisson braisé emballé isotherme"
        },
        dropoff: {
            address: "Immeuble Postel 2001, 8ème étage",
            commune: "Plateau",
            quartier: "Centre des affaires",
            landmark: "Près de la Banque Centrale",
            contactName: "Fatou Traoré",
            contactPhone: "+225 01 23 45 67 89"
        },
        packageDetails: {
            title: "Menu déjeuner Garba spécial",
            urgent: true
        },
        rider: {
            id: "rid-2",
            name: "Bakary Diarra",
            phone: "+225 05 55 66 77 88",
            vehicleType: "MOTO",
            plateNumber: "1932 GH 01",
            rating: 4.8,
            completedDeliveries: 189,
            isOnline: true
        },
        pricing: {
            distanceKm: 12.1,
            estimatedMinutes: 30,
            priceXOF: 3200
        },
        payment: {
            method: "CASH",
            status: "PENDING",
            amount: 3200,
            deliveryFee: 3200
        },
        deliveryCode: "7815",
        createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 2 * 60 * 1000).toISOString()
    },
    {
        id: "ord-003",
        trackingNumber: "FLV-9012",
        category: "pharmacie",
        status: "DELIVERED",
        customerId: "usr-1",
        customerName: "Kouamé Jean",
        customerPhone: "+225 07 48 92 10 11",
        pickup: {
            address: "Pharmacie Saint Jean",
            commune: "Cocody",
            quartier: "Riviera 3",
            landmark: "Carrefour Saint-Jean",
            contactName: "Dr. Kassi",
            contactPhone: "+225 07 88 99 00 11"
        },
        dropoff: {
            address: "Cité Belle-Vue, Villa 45",
            commune: "Cocody",
            quartier: "Riviera Palmeraie",
            landmark: "Près du collège André Malraux",
            contactName: "Kouamé Jean",
            contactPhone: "+225 07 48 92 10 11"
        },
        packageDetails: {
            title: "Produits de parapharmacie",
            urgent: false
        },
        rider: {
            id: "rid-1",
            name: "Ibrahim Koné",
            phone: "+225 07 01 02 03 04",
            vehicleType: "MOTO",
            rating: 4.9,
            completedDeliveries: 342,
            isOnline: true
        },
        pricing: {
            distanceKm: 4.2,
            estimatedMinutes: 14,
            priceXOF: 1500
        },
        payment: {
            method: "CASH",
            status: "PAID",
            amount: 1500,
            deliveryFee: 1500
        },
        deliveryCode: "1093",
        createdAt: new Date(Date.now() - 180 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 120 * 60 * 1000).toISOString()
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/utils/format-xof.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "formatXOF",
    ()=>formatXOF
]);
function formatXOF(amount) {
    return new Intl.NumberFormat("fr-CI", {
        style: "currency",
        currency: "XOF",
        maximumFractionDigits: 0
    }).format(amount).replace("XOF", "FCFA");
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconData",
    ()=>__iconData,
    "default",
    ()=>ChevronRight
]);
/**
 * @license lucide-react v1.72.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.mjs [app-client] (ecmascript)");
;
const __iconData = {
    name: "chevron-right",
    size: 24,
    node: [
        [
            "path",
            {
                d: "m9 18 6-6-6-6",
                key: "mthhwq"
            }
        ]
    ]
};
__iconData.node;
const ChevronRight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(__iconData);
;
}),
"[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript) <export default as ChevronRight>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ChevronRight",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_0enhh0ds1kfo7._.js.map