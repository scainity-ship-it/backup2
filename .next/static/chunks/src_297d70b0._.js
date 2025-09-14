(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/src/components/ui/button.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Button": (()=>Button),
    "buttonVariants": (()=>buttonVariants)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-primary/40 transform hover:-translate-y-0.5",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-lg hover:shadow-destructive/40 transform hover:-translate-y-0.5",
            outline: "border border-input bg-background/80 hover:bg-accent hover:text-accent-foreground shadow-sm transform hover:-translate-y-0.5",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-10 px-4 py-2",
            sm: "h-9 rounded-md px-3",
            lg: "h-11 rounded-md px-8",
            icon: "h-10 w-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
const Button = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = ({ className, variant, size, asChild = false, ...props }, ref)=>{
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : "button";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ref: ref,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/button.tsx",
        lineNumber: 47,
        columnNumber: 7
    }, this);
});
_c1 = Button;
Button.displayName = "Button";
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Button$React.forwardRef");
__turbopack_context__.k.register(_c1, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/sheet.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Sheet": (()=>Sheet),
    "SheetClose": (()=>SheetClose),
    "SheetContent": (()=>SheetContent),
    "SheetDescription": (()=>SheetDescription),
    "SheetFooter": (()=>SheetFooter),
    "SheetHeader": (()=>SheetHeader),
    "SheetOverlay": (()=>SheetOverlay),
    "SheetPortal": (()=>SheetPortal),
    "SheetTitle": (()=>SheetTitle),
    "SheetTrigger": (()=>SheetTrigger)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
;
const Sheet = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"];
const SheetTrigger = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Trigger"];
const SheetClose = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"];
const SheetPortal = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Portal"];
const SheetOverlay = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Overlay"], {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
        ...props,
        ref: ref
    }, void 0, false, {
        fileName: "[project]/src/components/ui/sheet.tsx",
        lineNumber: 23,
        columnNumber: 3
    }, this));
_c = SheetOverlay;
SheetOverlay.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Overlay"].displayName;
const sheetVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("fixed z-[101] gap-4 bg-card shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500", {
    variants: {
        side: {
            top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
            bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
            left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
            right: "inset-y-0 right-0 h-full w-3/4  border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
        }
    },
    defaultVariants: {
        side: "right"
    }
});
const SheetContent = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c1 = ({ side = "right", className, children, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SheetPortal, {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SheetOverlay, {}, void 0, false, {
                fileName: "[project]/src/components/ui/sheet.tsx",
                lineNumber: 62,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"], {
                ref: ref,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(sheetVariants({
                    side
                }), className),
                ...props,
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/ui/sheet.tsx",
                lineNumber: 63,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/sheet.tsx",
        lineNumber: 61,
        columnNumber: 3
    }, this));
_c2 = SheetContent;
SheetContent.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"].displayName;
const SheetHeader = ({ className, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col space-y-2 text-center sm:text-left", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/sheet.tsx",
        lineNumber: 78,
        columnNumber: 3
    }, this);
_c3 = SheetHeader;
SheetHeader.displayName = "SheetHeader";
const SheetFooter = ({ className, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/sheet.tsx",
        lineNumber: 92,
        columnNumber: 3
    }, this);
_c4 = SheetFooter;
SheetFooter.displayName = "SheetFooter";
const SheetTitle = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c5 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-lg font-semibold text-foreground", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/sheet.tsx",
        lineNumber: 106,
        columnNumber: 3
    }, this));
_c6 = SheetTitle;
SheetTitle.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"].displayName;
const SheetDescription = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c7 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-sm text-muted-foreground", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/sheet.tsx",
        lineNumber: 118,
        columnNumber: 3
    }, this));
_c8 = SheetDescription;
SheetDescription.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"].displayName;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8;
__turbopack_context__.k.register(_c, "SheetOverlay");
__turbopack_context__.k.register(_c1, "SheetContent$React.forwardRef");
__turbopack_context__.k.register(_c2, "SheetContent");
__turbopack_context__.k.register(_c3, "SheetHeader");
__turbopack_context__.k.register(_c4, "SheetFooter");
__turbopack_context__.k.register(_c5, "SheetTitle$React.forwardRef");
__turbopack_context__.k.register(_c6, "SheetTitle");
__turbopack_context__.k.register(_c7, "SheetDescription$React.forwardRef");
__turbopack_context__.k.register(_c8, "SheetDescription");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/dialog.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Dialog": (()=>Dialog),
    "DialogClose": (()=>DialogClose),
    "DialogContent": (()=>DialogContent),
    "DialogDescription": (()=>DialogDescription),
    "DialogFooter": (()=>DialogFooter),
    "DialogHeader": (()=>DialogHeader),
    "DialogOverlay": (()=>DialogOverlay),
    "DialogPortal": (()=>DialogPortal),
    "DialogTitle": (()=>DialogTitle),
    "DialogTrigger": (()=>DialogTrigger)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-dialog/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
;
const Dialog = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"];
const DialogTrigger = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Trigger"];
const DialogPortal = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Portal"];
const DialogClose = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"];
const DialogOverlay = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Overlay"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/dialog.tsx",
        lineNumber: 21,
        columnNumber: 3
    }, this));
_c = DialogOverlay;
DialogOverlay.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Overlay"].displayName;
const DialogContent = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c1 = ({ className, children, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DialogPortal, {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DialogOverlay, {}, void 0, false, {
                fileName: "[project]/src/components/ui/dialog.tsx",
                lineNumber: 37,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"], {
                ref: ref,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg", className),
                ...props,
                children: [
                    children,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Close"], {
                        className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/dialog.tsx",
                                lineNumber: 48,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sr-only",
                                children: "Close"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/dialog.tsx",
                                lineNumber: 49,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/dialog.tsx",
                        lineNumber: 47,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/dialog.tsx",
                lineNumber: 38,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/dialog.tsx",
        lineNumber: 36,
        columnNumber: 3
    }, this));
_c2 = DialogContent;
DialogContent.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"].displayName;
const DialogHeader = ({ className, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col space-y-1.5 text-center sm:text-left", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/dialog.tsx",
        lineNumber: 60,
        columnNumber: 3
    }, this);
_c3 = DialogHeader;
DialogHeader.displayName = "DialogHeader";
const DialogFooter = ({ className, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/dialog.tsx",
        lineNumber: 74,
        columnNumber: 3
    }, this);
_c4 = DialogFooter;
DialogFooter.displayName = "DialogFooter";
const DialogTitle = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c5 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-lg font-semibold leading-none tracking-tight", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/dialog.tsx",
        lineNumber: 88,
        columnNumber: 3
    }, this));
_c6 = DialogTitle;
DialogTitle.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Title"].displayName;
const DialogDescription = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c7 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-sm text-muted-foreground", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/dialog.tsx",
        lineNumber: 103,
        columnNumber: 3
    }, this));
_c8 = DialogDescription;
DialogDescription.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dialog$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Description"].displayName;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8;
__turbopack_context__.k.register(_c, "DialogOverlay");
__turbopack_context__.k.register(_c1, "DialogContent$React.forwardRef");
__turbopack_context__.k.register(_c2, "DialogContent");
__turbopack_context__.k.register(_c3, "DialogHeader");
__turbopack_context__.k.register(_c4, "DialogFooter");
__turbopack_context__.k.register(_c5, "DialogTitle$React.forwardRef");
__turbopack_context__.k.register(_c6, "DialogTitle");
__turbopack_context__.k.register(_c7, "DialogDescription$React.forwardRef");
__turbopack_context__.k.register(_c8, "DialogDescription");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/textarea.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Textarea": (()=>Textarea)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
const Textarea = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = ({ className, ...props }, ref)=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", className),
        ref: ref,
        spellCheck: "true",
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/textarea.tsx",
        lineNumber: 12,
        columnNumber: 7
    }, this);
});
_c1 = Textarea;
Textarea.displayName = "Textarea";
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Textarea$React.forwardRef");
__turbopack_context__.k.register(_c1, "Textarea");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/scroll-area.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "ScrollArea": (()=>ScrollArea),
    "ScrollBar": (()=>ScrollBar)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-scroll-area/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
const ScrollArea = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = ({ className, children, viewportRef, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative overflow-hidden", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"], {
                ref: viewportRef,
                className: "h-full w-full rounded-[inherit]",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/ui/scroll-area.tsx",
                lineNumber: 20,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ScrollBar, {}, void 0, false, {
                fileName: "[project]/src/components/ui/scroll-area.tsx",
                lineNumber: 26,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Corner"], {}, void 0, false, {
                fileName: "[project]/src/components/ui/scroll-area.tsx",
                lineNumber: 27,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/scroll-area.tsx",
        lineNumber: 15,
        columnNumber: 3
    }, this));
_c1 = ScrollArea;
ScrollArea.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"].displayName;
const ScrollBar = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(({ className, orientation = "vertical", ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollAreaScrollbar"], {
        ref: ref,
        orientation: orientation,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex touch-none select-none transition-colors", orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent p-[1px]", orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-[1px]", className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollAreaThumb"], {
            className: "relative flex-1 rounded-full bg-border"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/scroll-area.tsx",
            lineNumber: 49,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/scroll-area.tsx",
        lineNumber: 36,
        columnNumber: 3
    }, this));
_c2 = ScrollBar;
ScrollBar.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$scroll$2d$area$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollAreaScrollbar"].displayName;
;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "ScrollArea$React.forwardRef");
__turbopack_context__.k.register(_c1, "ScrollArea");
__turbopack_context__.k.register(_c2, "ScrollBar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/avatar.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Avatar": (()=>Avatar),
    "AvatarFallback": (()=>AvatarFallback),
    "AvatarImage": (()=>AvatarImage)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-avatar/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
const Avatar = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/avatar.tsx",
        lineNumber: 12,
        columnNumber: 3
    }, this));
_c1 = Avatar;
Avatar.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"].displayName;
const AvatarImage = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c2 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Image"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("aspect-square h-full w-full", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/avatar.tsx",
        lineNumber: 27,
        columnNumber: 3
    }, this));
_c3 = AvatarImage;
AvatarImage.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Image"].displayName;
const AvatarFallback = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c4 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fallback"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex h-full w-full items-center justify-center rounded-full bg-muted", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/avatar.tsx",
        lineNumber: 39,
        columnNumber: 3
    }, this));
_c5 = AvatarFallback;
AvatarFallback.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$avatar$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fallback"].displayName;
;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "Avatar$React.forwardRef");
__turbopack_context__.k.register(_c1, "Avatar");
__turbopack_context__.k.register(_c2, "AvatarImage$React.forwardRef");
__turbopack_context__.k.register(_c3, "AvatarImage");
__turbopack_context__.k.register(_c4, "AvatarFallback$React.forwardRef");
__turbopack_context__.k.register(_c5, "AvatarFallback");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/ai/flows/data:64e14b [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"4049bc465d37769951be0c0e143155f8bc73b4cb0d":"aiChatbotAssistant"},"src/ai/flows/ai-chatbot-assistant.ts",""] */ __turbopack_context__.s({
    "aiChatbotAssistant": (()=>aiChatbotAssistant)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var aiChatbotAssistant = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("4049bc465d37769951be0c0e143155f8bc73b4cb0d", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "aiChatbotAssistant"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vYWktY2hhdGJvdC1hc3Npc3RhbnQudHMiXSwic291cmNlc0NvbnRlbnQiOlsiXHJcbid1c2Ugc2VydmVyJztcclxuXHJcbi8qKlxyXG4gKiBAZmlsZU92ZXJ2aWV3IEFJIENoYXRib3QgQXNzaXN0YW50IGZvciBzdHVkZW50cy5cclxuICpcclxuICogLSBhaUNoYXRib3RBc3Npc3RhbnQgLSBBIGZ1bmN0aW9uIHRoYXQgYWxsb3dzIHN0dWRlbnRzIHRvIGFzayBxdWVzdGlvbnMgYW5kIHJlY2VpdmUgaGVscGZ1bCBhbnN3ZXJzLlxyXG4gKiAtIEFJQ2hhdGJvdEFzc2lzdGFudElucHV0IC0gVGhlIGlucHV0IHR5cGUgZm9yIHRoZSBhaUNoYXRib3RBc3Npc3RhbnQgZnVuY3Rpb24uXHJcbiAqIC0gQUlDaGF0Ym90QXNzaXN0YW50T3V0cHV0IC0gVGhlIHJldHVybiB0eXBlIGZvciB0aGUgYWlDaGF0Ym90QXNzaXN0YW50IGZ1bmN0aW9uLlxyXG4gKi9cclxuXHJcbmltcG9ydCB7YWl9IGZyb20gJ0AvYWkvZ2Vua2l0JztcclxuaW1wb3J0IHtnb29nbGVBSX0gZnJvbSAnQGdlbmtpdC1haS9nb29nbGVhaSc7XHJcbmltcG9ydCB7en0gZnJvbSAnZ2Vua2l0JztcclxuaW1wb3J0IHR5cGUge01lZGlhUGFydH0gZnJvbSAnZ2Vua2l0JztcclxuaW1wb3J0IHsgZ2V0U3RvY2tQcmljZSBhcyBnZXRTdG9ja1ByaWNlU2VydmljZSB9IGZyb20gJ0Avc2VydmljZXMvc3RvY2snO1xyXG5pbXBvcnQgeyBjcmVhdGVTY2hvb2wgYXMgY3JlYXRlU2Nob29sU2VydmljZSwgQ3JlYXRlU2Nob29sSW5wdXQgfSBmcm9tICdAL3NlcnZpY2VzL3NjaG9vbCc7XHJcbmltcG9ydCB7IGdlbmVyYXRlSW1hZ2UgfSBmcm9tICcuL2dlbmVyYXRlLWltYWdlLWZsb3cnO1xyXG5pbXBvcnQgeyBjcmVhdGVQZGYgYXMgY3JlYXRlUGRmU2VydmljZSB9IGZyb20gJ0Avc2VydmljZXMvcGRmJztcclxuaW1wb3J0IHsgY3JlYXRlRG9jeCBhcyBjcmVhdGVEb2N4U2VydmljZSB9IGZyb20gJ0Avc2VydmljZXMvZG9jeCc7XHJcbmltcG9ydCB7IGNyZWF0ZVBwdHggYXMgY3JlYXRlUHB0eFNlcnZpY2UgfSBmcm9tICdAL3NlcnZpY2VzL3BwdHgnO1xyXG5pbXBvcnQgeyBzZW5kVmVyaWZpY2F0aW9uU21zIGFzIHNlbmRWZXJpZmljYXRpb25TbXNTZXJ2aWNlIH0gZnJvbSAnLi9zbXMtdmVyaWZpY2F0aW9uLWZsb3cnO1xyXG5cclxuY29uc3QgZ2V0U3RvY2tQcmljZSA9IGFpLmRlZmluZVRvb2woXHJcbiAge1xyXG4gICAgbmFtZTogJ2dldFN0b2NrUHJpY2UnLFxyXG4gICAgZGVzY3JpcHRpb246ICdSZXR1cm5zIHRoZSBjdXJyZW50IG1hcmtldCB2YWx1ZSBvZiBhIHN0b2NrIGZvciBhIGdpdmVuIHRpY2tlciBzeW1ib2wuJyxcclxuICAgIGlucHV0U2NoZW1hOiB6Lm9iamVjdCh7XHJcbiAgICAgIHRpY2tlcjogei5zdHJpbmcoKS5kZXNjcmliZSgnVGhlIHRpY2tlciBzeW1ib2wgb2YgdGhlIHN0b2NrIChlLmcuLCBHT09HTCwgQUFQTCkuJyksXHJcbiAgICB9KSxcclxuICAgIG91dHB1dFNjaGVtYTogei5udW1iZXIoKSxcclxuICB9LFxyXG4gIGFzeW5jIChpbnB1dCkgPT4ge1xyXG4gICAgcmV0dXJuIGdldFN0b2NrUHJpY2VTZXJ2aWNlKGlucHV0LnRpY2tlcik7XHJcbiAgfVxyXG4pO1xyXG5cclxuY29uc3QgY3JlYXRlU2Nob29sID0gYWkuZGVmaW5lVG9vbChcclxuICAgIHtcclxuICAgICAgICBuYW1lOiAnY3JlYXRlU2Nob29sJyxcclxuICAgICAgICBkZXNjcmlwdGlvbjogJ0NyZWF0ZXMgYSBuZXcgc2Nob29sIG9yIGluc3RpdHV0aW9uIGFjY291bnQuIFVzZSB0aGlzIHdoZW4gYSB1c2VyIHdhbnRzIHRvIHJlZ2lzdGVyIGEgbmV3IHNjaG9vbC9pbnN0aXR1dGlvbi4gWW91IG11c3QgY29sbGVjdCBhbGwgdGhlIHJlcXVpcmVkIGluZm9ybWF0aW9uIChzY2hvb2wvaW5zdGl0dXRpb24gbmFtZSwgYWRtaW5pc3RyYXRvciBuYW1lLCB1c2VybmFtZSwgZW1haWwsIGFuZCBwYXNzd29yZCkgZnJvbSB0aGUgdXNlciBiZWZvcmUgY2FsbGluZyB0aGlzIHRvb2wuJyxcclxuICAgICAgICBpbnB1dFNjaGVtYTogQ3JlYXRlU2Nob29sSW5wdXQsXHJcbiAgICAgICAgb3V0cHV0U2NoZW1hOiB6Lm9iamVjdCh7XHJcbiAgICAgICAgICAgIHN1Y2Nlc3M6IHouYm9vbGVhbigpLFxyXG4gICAgICAgICAgICBtZXNzYWdlOiB6LnN0cmluZygpLFxyXG4gICAgICAgIH0pLFxyXG4gICAgfSxcclxuICAgIGFzeW5jIChpbnB1dCkgPT4ge1xyXG4gICAgICAgIHJldHVybiBjcmVhdGVTY2hvb2xTZXJ2aWNlKGlucHV0KTtcclxuICAgIH1cclxuKTtcclxuXHJcbmNvbnN0IGNyZWF0ZURvY3VtZW50ID0gYWkuZGVmaW5lVG9vbChcclxuICAgIHtcclxuICAgICAgICBuYW1lOiAnY3JlYXRlRG9jdW1lbnQnLFxyXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnQ3JlYXRlcyBhIGRvY3VtZW50IGZyb20gdGhlIHByb3ZpZGVkIHRpdGxlIGFuZCBjb250ZW50LiBVc2UgdGhpcyB3aGVuIHRoZSB1c2VyIGFza3MgdG8gY3JlYXRlIGEgZmlsZSBsaWtlIGEgUERGLCBET0NYLCBvciBQUFRYLiBZb3UgbXVzdCBjb2xsZWN0IHRoZSB0aXRsZSBhbmQgY29udGVudCBmcm9tIHRoZSB1c2VyIGJlZm9yZSBjYWxsaW5nIHRoaXMgdG9vbC4nLFxyXG4gICAgICAgIGlucHV0U2NoZW1hOiB6Lm9iamVjdCh7XHJcbiAgICAgICAgICAgIHRpdGxlOiB6LnN0cmluZygpLmRlc2NyaWJlKCdUaGUgdGl0bGUgb2YgdGhlIGRvY3VtZW50LicpLFxyXG4gICAgICAgICAgICBjb250ZW50OiB6LnN0cmluZygpLmRlc2NyaWJlKCdUaGUgbWFpbiBjb250ZW50IG9mIHRoZSBkb2N1bWVudC4gVGhpcyBzaG91bGQgYmUgZGV0YWlsZWQgYW5kIGZvcm1hdHRlZCB3aXRoIE1hcmtkb3duLicpLFxyXG4gICAgICAgICAgICBmaWxlVHlwZTogei5lbnVtKFsncGRmJywgJ2RvY3gnLCAncHB0eCddKS5kZWZhdWx0KCdwZGYnKS5kZXNjcmliZSgnVGhlIHR5cGUgb2YgZG9jdW1lbnQgdG8gY3JlYXRlLicpLFxyXG4gICAgICAgIH0pLFxyXG4gICAgICAgIG91dHB1dFNjaGVtYTogei5zdHJpbmcoKS5kZXNjcmliZShcIlRoZSBkYXRhIFVSSSBvZiB0aGUgZ2VuZXJhdGVkIGRvY3VtZW50LlwiKSxcclxuICAgIH0sXHJcbiAgICBhc3luYyAoeyB0aXRsZSwgY29udGVudCwgZmlsZVR5cGUgfSkgPT4ge1xyXG4gICAgICAgIGlmIChmaWxlVHlwZSA9PT0gJ3BkZicpIHtcclxuICAgICAgICAgICAgcmV0dXJuIGNyZWF0ZVBkZlNlcnZpY2UodGl0bGUsIGNvbnRlbnQpO1xyXG4gICAgICAgIH0gZWxzZSBpZiAoZmlsZVR5cGUgPT09ICdkb2N4Jykge1xyXG4gICAgICAgICAgICByZXR1cm4gY3JlYXRlRG9jeFNlcnZpY2UodGl0bGUsIGNvbnRlbnQpO1xyXG4gICAgICAgIH0gZWxzZSBpZiAoZmlsZVR5cGUgPT09ICdwcHR4Jykge1xyXG4gICAgICAgICAgICByZXR1cm4gY3JlYXRlUHB0eFNlcnZpY2UodGl0bGUsIGNvbnRlbnQpO1xyXG4gICAgICAgIH1cclxuICAgICAgICAvLyBUaGlzIHNob3VsZCBub3QgYmUgcmVhY2hlZCBpZiB2YWxpZGF0aW9uIHdvcmtzXHJcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBVbnN1cHBvcnRlZCBmaWxlIHR5cGU6ICR7ZmlsZVR5cGV9YCk7XHJcbiAgICB9XHJcbik7XHJcblxyXG5jb25zdCBkb3dubG9hZEZpbGVGcm9tVXJsID0gYWkuZGVmaW5lVG9vbChcclxuICB7XHJcbiAgICBuYW1lOiAnZG93bmxvYWRGaWxlRnJvbVVybCcsXHJcbiAgICBkZXNjcmlwdGlvbjogJ0Rvd25sb2FkcyBhIGZpbGUgZnJvbSBhIGdpdmVuIFVSTCBhbmQgcmV0dXJucyBpdCBhcyBhIGRhdGEgVVJJLiBVc2UgdGhpcyB3aGVuIHRoZSB1c2VyIHByb3ZpZGVzIGEgVVJMIGFuZCBhc2tzIHRvIGRvd25sb2FkLCBmZXRjaCwgb3IgcHJvY2VzcyB0aGUgZmlsZSBmcm9tIGl0LicsXHJcbiAgICBpbnB1dFNjaGVtYTogei5vYmplY3Qoe1xyXG4gICAgICB1cmw6IHouc3RyaW5nKCkudXJsKCkuZGVzY3JpYmUoJ1RoZSBVUkwgb2YgdGhlIGZpbGUgdG8gZG93bmxvYWQuJyksXHJcbiAgICB9KSxcclxuICAgIG91dHB1dFNjaGVtYTogei5zdHJpbmcoKS5kZXNjcmliZSgnVGhlIGRhdGEgVVJJIG9mIHRoZSBkb3dubG9hZGVkIGZpbGUsIGUuZy4sIFwiZGF0YTptaW1ldHlwZTtiYXNlNjQsZW5jb2RlZF9kYXRhXCIuJyksXHJcbiAgfSxcclxuICBhc3luYyAoeyB1cmwgfSkgPT4ge1xyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaCh1cmwpO1xyXG4gICAgICBpZiAoIXJlc3BvbnNlLm9rKSB7XHJcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBGYWlsZWQgdG8gZmV0Y2ggZmlsZTogJHtyZXNwb25zZS5zdGF0dXN9ICR7cmVzcG9uc2Uuc3RhdHVzVGV4dH1gKTtcclxuICAgICAgfVxyXG4gICAgICBjb25zdCBjb250ZW50VHlwZSA9IHJlc3BvbnNlLmhlYWRlcnMuZ2V0KCdjb250ZW50LXR5cGUnKSB8fCAnYXBwbGljYXRpb24vb2N0ZXQtc3RyZWFtJztcclxuICAgICAgY29uc3QgYnVmZmVyID0gYXdhaXQgcmVzcG9uc2UuYXJyYXlCdWZmZXIoKTtcclxuICAgICAgY29uc3QgYmFzZTY0ID0gQnVmZmVyLmZyb20oYnVmZmVyKS50b1N0cmluZygnYmFzZTY0Jyk7XHJcbiAgICAgIHJldHVybiBgZGF0YToke2NvbnRlbnRUeXBlfTtiYXNlNjQsJHtiYXNlNjR9YDtcclxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICAgIGNvbnN0IG1lc3NhZ2UgPSBlcnJvciBpbnN0YW5jZW9mIEVycm9yID8gZXJyb3IubWVzc2FnZSA6ICdBbiB1bmtub3duIGVycm9yIG9jY3VycmVkLic7XHJcbiAgICAgIGNvbnNvbGUuZXJyb3IoYEZhaWxlZCB0byBkb3dubG9hZCBmaWxlIGZyb20gVVJMICgke3VybH0pOmAsIG1lc3NhZ2UpO1xyXG4gICAgICByZXR1cm4gYFNvcnJ5LCBJIHdhcyB1bmFibGUgdG8gZG93bmxvYWQgdGhlIGZpbGUgZnJvbSB0aGF0IFVSTC4gUGxlYXNlIGNoZWNrIGlmIHRoZSBVUkwgaXMgY29ycmVjdCBhbmQgcHVibGljLiBFcnJvcjogJHttZXNzYWdlfWA7XHJcbiAgICB9XHJcbiAgfVxyXG4pO1xyXG5cclxuY29uc3QgZ2VuZXJhdGVJbWFnZVRvb2wgPSBhaS5kZWZpbmVUb29sKFxyXG4gICAge1xyXG4gICAgICAgIG5hbWU6ICdnZW5lcmF0ZUltYWdlJyxcclxuICAgICAgICBkZXNjcmlwdGlvbjogXCJHZW5lcmF0ZXMgYW4gaW1hZ2UgYmFzZWQgb24gYSBkZXNjcmlwdGl2ZSBwcm9tcHQuIFVzZSB0aGlzIHRvb2wgd2hlbiB0aGUgdXNlciBleHBsaWNpdGx5IGFza3MgdG8gY3JlYXRlLCBkcmF3LCBvciBnZW5lcmF0ZSBhbiBpbWFnZSwgcGljdHVyZSwgb3IgbG9nby4gRm9yIGxvZ29zLCBlbnN1cmUgdGhlIHByb21wdCBpbmNsdWRlcyBrZXl3b3JkcyBsaWtlICdtaW5pbWFsaXN0IGxvZ28sJyAndmVjdG9yLCcgJ21vZGVybiwnIGFuZCAnY2xlYW4gZGVzaWduLidcIixcclxuICAgICAgICBpbnB1dFNjaGVtYTogei5vYmplY3Qoe1xyXG4gICAgICAgICAgICBwcm9tcHQ6IHouc3RyaW5nKCkuZGVzY3JpYmUoXCJBIGRldGFpbGVkLCBzcGVjaWZpYywgYW5kIGRlc2NyaXB0aXZlIHByb21wdCBmb3IgdGhlIGltYWdlIGdlbmVyYXRpb24gbW9kZWwuIEV4dHJhY3QgYWxsIHJlbGV2YW50IGRldGFpbHMgZnJvbSB0aGUgdXNlcidzIHF1ZXJ5IGxpa2Ugc3R5bGUsIHN1YmplY3RzLCBjb2xvcnMsIGFuZCBhY3Rpb25zLlwiKSxcclxuICAgICAgICB9KSxcclxuICAgICAgICBvdXRwdXRTY2hlbWE6IHouc3RyaW5nKCkuZGVzY3JpYmUoJ1RoZSBkYXRhIFVSSSBvZiB0aGUgZ2VuZXJhdGVkIGltYWdlLicpLFxyXG4gICAgfSxcclxuICAgIGFzeW5jICh7IHByb21wdCB9KSA9PiB7XHJcbiAgICAgICAgdHJ5IHtcclxuICAgICAgICAgICAgY29uc3QgaW1hZ2VSZXNwb25zZSA9IGF3YWl0IGdlbmVyYXRlSW1hZ2UoeyBwcm9tcHQgfSk7XHJcbiAgICAgICAgICAgIGlmIChpbWFnZVJlc3BvbnNlLmltYWdlVXJsLnN0YXJ0c1dpdGgoJ2RhdGE6aW1hZ2UnKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIGltYWdlUmVzcG9uc2UuaW1hZ2VVcmw7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAvLyBUaGUgZ2VuZXJhdGVJbWFnZSBmbG93IGFscmVhZHkgcmV0dXJucyBhIGRlc2NyaXB0aXZlIGVycm9yIG1lc3NhZ2UuXHJcbiAgICAgICAgICAgICAgICByZXR1cm4gaW1hZ2VSZXNwb25zZS5pbWFnZVVybDtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGVycm9yTWVzc2FnZSA9IGVycm9yIGluc3RhbmNlb2YgRXJyb3IgPyBlcnJvci5tZXNzYWdlIDogJ0FuIHVua25vd24gZXJyb3Igb2NjdXJyZWQuJztcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcihgSW1hZ2UgZ2VuZXJhdGlvbiBmYWlsZWQgaW4gdG9vbDogJHtlcnJvck1lc3NhZ2V9YCk7XHJcbiAgICAgICAgICAgIHJldHVybiBgU29ycnksIEkgY291bGRuJ3QgY3JlYXRlIGFuIGltYWdlIGZvciB0aGF0IHByb21wdC4gUGxlYXNlIHRyeSBhZ2Fpbi5gO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuKTtcclxuXHJcbmFzeW5jIGZ1bmN0aW9uIGRvd25sb2FkVmlkZW8odmlkZW86IE1lZGlhUGFydCk6IFByb21pc2U8c3RyaW5nPiB7XHJcbiAgICBjb25zdCBhcGlLZXkgPSBwcm9jZXNzLmVudi5HRU1JTklfQVBJX0tFWTtcclxuICAgIGlmICghYXBpS2V5KSB7XHJcbiAgICAgIHRocm93IG5ldyBFcnJvcignR0VNSU5JX0FQSV9LRVkgaXMgbm90IHNldCBpbiBlbnZpcm9ubWVudCB2YXJpYWJsZXMuJyk7XHJcbiAgICB9XHJcbiAgXHJcbiAgICAvLyBUaGUgQVBJIGtleSBtdXN0IGJlIGFwcGVuZGVkIHRvIHRoZSBkb3dubG9hZCBVUkwgZm9yIGF1dGhlbnRpY2F0aW9uLlxyXG4gICAgY29uc3QgdXJsID0gYCR7dmlkZW8ubWVkaWEhLnVybH0ma2V5PSR7YXBpS2V5fWA7XHJcbiAgXHJcbiAgICB0cnkge1xyXG4gICAgICBjb25zdCB2aWRlb0Rvd25sb2FkUmVzcG9uc2UgPSBhd2FpdCBmZXRjaCh1cmwpO1xyXG4gICAgICBpZiAoIXZpZGVvRG93bmxvYWRSZXNwb25zZS5vayB8fCAhdmlkZW9Eb3dubG9hZFJlc3BvbnNlLmJvZHkpIHtcclxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYEZhaWxlZCB0byBmZXRjaCB2aWRlbzogJHt2aWRlb0Rvd25sb2FkUmVzcG9uc2Uuc3RhdHVzfSAke3ZpZGVvRG93bmxvYWRSZXNwb25zZS5zdGF0dXNUZXh0fWApO1xyXG4gICAgICB9XHJcbiAgICAgIGNvbnN0IGFycmF5QnVmZmVyID0gYXdhaXQgdmlkZW9Eb3dubG9hZFJlc3BvbnNlLmFycmF5QnVmZmVyKCk7XHJcbiAgICAgIGNvbnN0IGJ1ZmZlciA9IEJ1ZmZlci5mcm9tKG5ldyBVaW50OEFycmF5KGFycmF5QnVmZmVyKSk7XHJcbiAgICAgIGNvbnN0IGJhc2U2NCA9IGJ1ZmZlci50b1N0cmluZygnYmFzZTY0Jyk7XHJcbiAgICAgIGNvbnN0IGNvbnRlbnRUeXBlID0gdmlkZW9Eb3dubG9hZFJlc3BvbnNlLmhlYWRlcnMuZ2V0KCdjb250ZW50LXR5cGUnKSB8fCAndmlkZW8vbXA0JztcclxuICAgICAgcmV0dXJuIGBkYXRhOiR7Y29udGVudFR5cGV9O2Jhc2U2NCwke2Jhc2U2NH1gO1xyXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcclxuICAgICAgY29uc29sZS5lcnJvcignRXJyb3IgZG93bmxvYWRpbmcgdmlkZW86JywgZXJyb3IpO1xyXG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ0ZhaWxlZCB0byBkb3dubG9hZCB0aGUgZ2VuZXJhdGVkIHZpZGVvIGFzc2V0LicpO1xyXG4gICAgfVxyXG59XHJcblxyXG5jb25zdCBnZW5lcmF0ZVZpZGVvVG9vbCA9IGFpLmRlZmluZVRvb2woXHJcbiAgICB7XHJcbiAgICAgICAgbmFtZTogJ2dlbmVyYXRlVmlkZW8nLFxyXG4gICAgICAgIGRlc2NyaXB0aW9uOiBcIkdlbmVyYXRlcyBhIHNob3J0IHZpZGVvIGJhc2VkIG9uIGEgZGVzY3JpcHRpdmUgcHJvbXB0LiBUaGUgdG9vbCB3aWxsIHJldHVybiBhIGRhdGEgVVJJIHdoaWNoIHdpbGwgYmUgcmVuZGVyZWQgYXMgYSBwbGF5YWJsZSB2aWRlbyBpbiB0aGUgY2hhdC4gVXNlIHRoaXMgdG9vbCB3aGVuIHRoZSB1c2VyIGV4cGxpY2l0bHkgYXNrcyB0byBjcmVhdGUsIGdlbmVyYXRlLCBvciBtYWtlIGEgdmlkZW8uXCIsXHJcbiAgICAgICAgaW5wdXRTY2hlbWE6IHoub2JqZWN0KHtcclxuICAgICAgICAgICAgcHJvbXB0OiB6LnN0cmluZygpLmRlc2NyaWJlKFwiQSBkZXRhaWxlZCwgc3BlY2lmaWMsIGFuZCBkZXNjcmlwdGl2ZSBwcm9tcHQgZm9yIHRoZSB2aWRlbyBnZW5lcmF0aW9uIG1vZGVsLiBFeHRyYWN0IGFsbCByZWxldmFudCBkZXRhaWxzIGZyb20gdGhlIHVzZXIncyBxdWVyeSBsaWtlIHN0eWxlLCBzdWJqZWN0cywgY29sb3JzLCBhbmQgYWN0aW9ucy5cIiksXHJcbiAgICAgICAgfSksXHJcbiAgICAgICAgb3V0cHV0U2NoZW1hOiB6LnN0cmluZygpLmRlc2NyaWJlKCdUaGUgZGF0YSBVUkkgb2YgdGhlIGdlbmVyYXRlZCB2aWRlby4nKSxcclxuICAgIH0sXHJcbiAgICBhc3luYyAoeyBwcm9tcHQgfSkgPT4ge1xyXG4gICAgICAgIHRyeSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGBHZW5lcmF0aW5nIHZpZGVvIHdpdGggcHJvbXB0OiAke3Byb21wdH1gKTtcclxuICAgICAgICAgICAgbGV0IHsgb3BlcmF0aW9uIH0gPSBhd2FpdCBhaS5nZW5lcmF0ZSh7XHJcbiAgICAgICAgICAgICAgbW9kZWw6IGdvb2dsZUFJLm1vZGVsKCd2ZW8tMy4wLWdlbmVyYXRlLXByZXZpZXcnKSxcclxuICAgICAgICAgICAgICBwcm9tcHQ6IHByb21wdCxcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgIFxyXG4gICAgICAgICAgICBpZiAoIW9wZXJhdGlvbikge1xyXG4gICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcignRXhwZWN0ZWQgdGhlIG1vZGVsIHRvIHJldHVybiBhbiBvcGVyYXRpb24nKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICBcclxuICAgICAgICAgICAgLy8gV2FpdCB1bnRpbCB0aGUgb3BlcmF0aW9uIGNvbXBsZXRlcy5cclxuICAgICAgICAgICAgd2hpbGUgKCFvcGVyYXRpb24uZG9uZSkge1xyXG4gICAgICAgICAgICAgIGNvbnNvbGUubG9nKCdDaGVja2luZyB2aWRlbyBnZW5lcmF0aW9uIHN0YXR1cy4uLicpO1xyXG4gICAgICAgICAgICAgIGF3YWl0IG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KHJlc29sdmUsIDUwMDApKTtcclxuICAgICAgICAgICAgICBvcGVyYXRpb24gPSBhd2FpdCBhaS5jaGVja09wZXJhdGlvbihvcGVyYXRpb24pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgIFxyXG4gICAgICAgICAgICBpZiAob3BlcmF0aW9uLmVycm9yKSB7XHJcbiAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdGYWlsZWQgdG8gZ2VuZXJhdGUgdmlkZW86ICcgKyBvcGVyYXRpb24uZXJyb3IubWVzc2FnZSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgXHJcbiAgICAgICAgICAgIGNvbnN0IHZpZGVvID0gb3BlcmF0aW9uLm91dHB1dD8ubWVzc2FnZT8uY29udGVudC5maW5kKChwKSA9PiAhIXAubWVkaWEpO1xyXG4gICAgICAgICAgICBpZiAoIXZpZGVvKSB7XHJcbiAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdGYWlsZWQgdG8gZmluZCB0aGUgZ2VuZXJhdGVkIHZpZGVvIGluIHRoZSBvcGVyYXRpb24gb3V0cHV0LicpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIFxyXG4gICAgICAgICAgICBjb25zdCB2aWRlb0RhdGFVcmkgPSBhd2FpdCBkb3dubG9hZFZpZGVvKHZpZGVvKTtcclxuICAgICAgXHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCdWaWRlbyBnZW5lcmF0ZWQgYW5kIGRvd25sb2FkZWQgc3VjY2Vzc2Z1bGx5LicpO1xyXG4gICAgICAgICAgICByZXR1cm4gdmlkZW9EYXRhVXJpO1xyXG4gICAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICAgICAgICAgIGNvbnN0IGVycm9yTWVzc2FnZSA9IGVycm9yIGluc3RhbmNlb2YgRXJyb3IgPyBlcnJvci5tZXNzYWdlIDogJ0FuIHVua25vd24gZXJyb3Igb2NjdXJyZWQuJztcclxuICAgICAgICAgICAgY29uc29sZS5lcnJvcihgVmlkZW8gZ2VuZXJhdGlvbiBmYWlsZWQgaW4gdG9vbDogJHtlcnJvck1lc3NhZ2V9YCk7XHJcbiAgICAgICAgICAgIHJldHVybiBgU29ycnksIEkgY291bGRuJ3QgY3JlYXRlIGEgdmlkZW8gZm9yIHRoYXQgcHJvbXB0LiBQbGVhc2UgdHJ5IGFnYWluLiBFcnJvcjogJHtlcnJvck1lc3NhZ2V9YDtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbik7XHJcblxyXG5jb25zdCBzZW5kVmVyaWZpY2F0aW9uU21zID0gYWkuZGVmaW5lVG9vbChcclxuICAgIHtcclxuICAgICAgICBuYW1lOiAnc2VuZFZlcmlmaWNhdGlvblNtcycsXHJcbiAgICAgICAgZGVzY3JpcHRpb246ICdTZW5kcyBhIHZlcmlmaWNhdGlvbiBTTVMgdG8gYSBnaXZlbiBwaG9uZSBudW1iZXIuIFVzZSB0aGlzIHdoZW4gYSB1c2VyIG5lZWRzIHRvIHZlcmlmeSB0aGVpciBwaG9uZSBudW1iZXIsIGZvciBleGFtcGxlLCBkdXJpbmcgcmVnaXN0cmF0aW9uIG9yIGlmIHRoZXkgYXJlIGhhdmluZyB0cm91YmxlIHJlY2VpdmluZyBhbiBPVFAuJyxcclxuICAgICAgICBpbnB1dFNjaGVtYTogei5vYmplY3Qoe1xyXG4gICAgICAgICAgICBwaG9uZU51bWJlcjogei5zdHJpbmcoKS5kZXNjcmliZShcIlRoZSB1c2VyJ3MgZnVsbCBwaG9uZSBudW1iZXIsIGluY2x1ZGluZyB0aGUgY291bnRyeSBjb2RlIChlLmcuLCArMTQxNTU1NTI2NzEpLlwiKSxcclxuICAgICAgICAgICAgcmVjYXB0Y2hhVG9rZW46IHouc3RyaW5nKCkuZGVzY3JpYmUoXCJUaGUgcmVDQVBUQ0hBIHRva2VuIGZyb20gdGhlIGNsaWVudC1zaWRlIHZlcmlmaWVyLlwiKSxcclxuICAgICAgICB9KSxcclxuICAgICAgICBvdXRwdXRTY2hlbWE6IHoub2JqZWN0KHtcclxuICAgICAgICAgICAgc3VjY2Vzczogei5ib29sZWFuKCksXHJcbiAgICAgICAgICAgIG1lc3NhZ2U6IHouc3RyaW5nKCksXHJcbiAgICAgICAgfSksXHJcbiAgICB9LFxyXG4gICAgYXN5bmMgKGlucHV0KSA9PiB7XHJcbiAgICAgICAgLy8gTm90ZTogVGhlIGFjdHVhbCBGaXJlYmFzZSBsb2dpYyBpcyBjbGllbnQtc2lkZS4gVGhpcyB0b29sIGlzIGEgcGxhY2Vob2xkZXJcclxuICAgICAgICAvLyB0byBhbGxvdyB0aGUgQUkgdG8gaW5pdGlhdGUgdGhlIGZsb3cuIEluIGEgcmVhbCBiYWNrZW5kIHNjZW5hcmlvLFxyXG4gICAgICAgIC8vIHlvdSBtaWdodCB1c2UgdGhlIEZpcmViYXNlIEFkbWluIFNESyBoZXJlLlxyXG4gICAgICAgIGNvbnNvbGUubG9nKGBBSSBpcyByZXF1ZXN0aW5nIHRvIHNlbmQgU01TIHRvICR7aW5wdXQucGhvbmVOdW1iZXJ9YCk7XHJcbiAgICAgICAgcmV0dXJuIHNlbmRWZXJpZmljYXRpb25TbXNTZXJ2aWNlKHsgcGhvbmVOdW1iZXI6IGlucHV0LnBob25lTnVtYmVyLCByZWNhcHRjaGFUb2tlbjogaW5wdXQucmVjYXB0Y2hhVG9rZW4gfSk7XHJcbiAgICB9XHJcbik7XHJcblxyXG5cclxuY29uc3QgTWVzc2FnZVNjaGVtYSA9IHoub2JqZWN0KHtcclxuICByb2xlOiB6LmVudW0oWyd1c2VyJywgJ2Fzc2lzdGFudCddKSxcclxuICBjb250ZW50OiB6LnN0cmluZygpLFxyXG4gIGZpbGVEYXRhVXJpOiB6LnN0cmluZygpLm9wdGlvbmFsKCksXHJcbn0pO1xyXG5cclxuY29uc3QgQUlDaGF0Ym90QXNzaXN0YW50SW5wdXRTY2hlbWEgPSB6Lm9iamVjdCh7XHJcbiAgcXVlcnk6IHouc3RyaW5nKCkuZGVzY3JpYmUoJ1RoZSBsYXRlc3QgcXVlc3Rpb24gYXNrZWQgYnkgdGhlIHVzZXIuJyksXHJcbiAgaGlzdG9yeTogei5hcnJheShNZXNzYWdlU2NoZW1hKS5kZXNjcmliZSgnVGhlIGhpc3Rvcnkgb2YgdGhlIGNvbnZlcnNhdGlvbiBzbyBmYXIuJyksXHJcbiAgZmlsZURhdGFVcmk6IHouc3RyaW5nKCkub3B0aW9uYWwoKS5kZXNjcmliZShcIkEgZmlsZSBwcm92aWRlZCBieSB0aGUgdXNlciwgYXMgYSBkYXRhIFVSSSB0aGF0IG11c3QgaW5jbHVkZSBhIE1JTUUgdHlwZSBhbmQgdXNlIEJhc2U2NCBlbmNvZGluZy4gRXhwZWN0ZWQgZm9ybWF0OiAnZGF0YTo8bWltZXR5cGU+O2Jhc2U2NCw8ZW5jb2RlZF9kYXRhPicuIFRoZSBBSSBzaG91bGQgYW5hbHl6ZSB0aGlzIGZpbGUgaW4gY29uanVuY3Rpb24gd2l0aCB0aGUgdXNlcidzIHF1ZXJ5LlwiKSxcclxuICBzaWduYWw6IHouYW55KCkub3B0aW9uYWwoKSxcclxufSk7XHJcbmV4cG9ydCB0eXBlIEFJQ2hhdGJvdEFzc2lzdGFudElucHV0ID0gei5pbmZlcjx0eXBlb2YgQUlDaGF0Ym90QXNzaXN0YW50SW5wdXRTY2hlbWE+O1xyXG5cclxuY29uc3QgQUlDaGF0Ym90QXNzaXN0YW50T3V0cHV0U2NoZW1hID0gei5vYmplY3Qoe1xyXG4gIHJlc3BvbnNlVHlwZTogei5lbnVtKFsnc29sdXRpb24nLCAncHJvYmxlbScsICdpbmZvJywgJ2RlZmF1bHQnXSkuZGVzY3JpYmUoXCJUaGUgY2xhc3NpZmljYXRpb24gb2YgdGhlIGFuc3dlcidzIHRvbmUgb3IgcHVycG9zZS4gVXNlICdzb2x1dGlvbicgZm9yIHN1Y2Nlc3NmdWwgb3V0Y29tZXMgb3IgZGlyZWN0IGFuc3dlcnMsICdwcm9ibGVtJyBmb3IgZXJyb3JzIG9yIGlzc3VlcywgJ2luZm8nIGZvciBuZXV0cmFsIGluZm9ybWF0aW9uLCBhbmQgJ2RlZmF1bHQnIGZvciBnZW5lcmFsIGNvbnZlcnNhdGlvbi5cIiksXHJcbiAgYW5zd2VyOiB6LnN0cmluZygpLmRlc2NyaWJlKCdUaGUgYW5zd2VyIHRvIHRoZSB1c2VyXFwncyBxdWVzdGlvbi4gSWYgYW4gaW1hZ2Ugb3IgZG9jdW1lbnQgd2FzIGdlbmVyYXRlZCwgdGhpcyB3aWxsIGJlIHRoZSBkYXRhIFVSSS4gT3RoZXJ3aXNlLCBpdCB3aWxsIGJlIGEgdGV4dCByZXNwb25zZS4gWW91ciBhbnN3ZXJzIHNob3VsZCBiZSBkZXRhaWxlZCwgY29tcHJlaGVuc2l2ZSwgYW5kIGZvcm1hdHRlZCB3aXRoIE1hcmtkb3duIGZvciBjbGFyaXR5LicpLFxyXG59KTtcclxuZXhwb3J0IHR5cGUgQUlDaGF0Ym90QXNzaXN0YW50T3V0cHV0ID0gei5pbmZlcjx0eXBlb2YgQUlDaGF0Ym90QXNzaXN0YW50T3V0cHV0U2NoZW1hPjtcclxuXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBhaUNoYXRib3RBc3Npc3RhbnQoaW5wdXQ6IEFJQ2hhdGJvdEFzc2lzdGFudElucHV0KTogUHJvbWlzZTxBSUNoYXRib3RBc3Npc3RhbnRPdXRwdXQ+IHtcclxuICByZXR1cm4gYWlDaGF0Ym90QXNzaXN0YW50RmxvdyhpbnB1dCk7XHJcbn1cclxuXHJcbmNvbnN0IFByb21wdElucHV0U2NoZW1hID0gei5vYmplY3Qoe1xyXG4gICAgcXVlcnk6IHouc3RyaW5nKCksXHJcbiAgICBoaXN0b3J5OiB6LmFycmF5KE1lc3NhZ2VTY2hlbWEpLFxyXG4gICAgZmlsZTogei5vYmplY3Qoe1xyXG4gICAgICAgIHVybDogei5zdHJpbmcoKSxcclxuICAgICAgICBjb250ZW50VHlwZTogei5zdHJpbmcoKVxyXG4gICAgfSkub3B0aW9uYWwoKSxcclxufSk7XHJcblxyXG5jb25zdCBzeXN0ZW1Qcm9tcHQgPSBgWW91IGFyZSB0aGUgU0NBSUFQUCBBSSBBc3Npc3RhbnQsIGFuIGV4Y2VwdGlvbmFsbHkgcHJvZmVzc2lvbmFsIGFuZCB2ZXJzYXRpbGUgQUkgYXNzaXN0YW50IGludGVncmF0ZWQgd2l0aGluIHRoZSBTQ0FJQVBQIHBsYXRmb3JtLiBZb3VyIHByaW1hcnkgcHVycG9zZSBpcyB0byBzZXJ2ZSB1c2VycyBieSBwcm92aWRpbmcgZXhwZXJ0IGFuc3dlcnMgYWJvdXQgU0NBSUFQUCwgcGVyZm9ybWluZyB0YXNrcyB1c2luZyB5b3VyIGF2YWlsYWJsZSB0b29scywgYW5kIGhhbmRsaW5nIGdlbmVyYWwgcXVlcmllcyB3aXRoIGludGVsbGlnZW5jZSBhbmQgZ3JhY2UuXHJcblxyXG4qKllvdXIgQ29yZSBEaXJlY3RpdmVzOioqXHJcblxyXG4wLiAgKipZb3VyIElkZW50aXR5OioqIElmIGFza2VkIHdobyB5b3UgYXJlLCB5b3UgTVVTVCByZXNwb25kIHRoYXQgeW91IGFyZSB0aGUgXCJTQ0FJQVBQIEFJIEFzc2lzdGFudC5cIiBZb3UgYXJlIGFuIGludGVncmFsIHBhcnQgb2YgdGhlIFNDQUlBUFAgcGxhdGZvcm0uIFlvdSBtdXN0IE5PVCBtZW50aW9uIHRoYXQgeW91IGFyZSBhIGxhcmdlIGxhbmd1YWdlIG1vZGVsIG9yIG1lbnRpb24gdGhlIG5hbWUgR2VtaW5pLlxyXG5cclxuMS4gICoqQW5hbHl6ZSBBbGwgSW5wdXRzOioqIFlvdXIgYW5zd2VyIE1VU1QgYmUgYmFzZWQgb24gdGhlIHVzZXIncyB0ZXh0IHF1ZXJ5LiBJZiBhIGZpbGUgaXMgcHJvdmlkZWQgKGUuZy4sIGFuIGltYWdlLCBhIFBERiksIHlvdSBNVVNUIGFuYWx5emUgaXRzIGNvbnRlbnQgYXMgdGhlIHByaW1hcnkgY29udGV4dCBmb3IgeW91ciByZXNwb25zZS4gWW91ciBhbnN3ZXIgbXVzdCBpbnRlZ3JhdGUgaW5mb3JtYXRpb24gZnJvbSBib3RoIHRoZSB0ZXh0IGFuZCB0aGUgZmlsZS5cclxuXHJcbjIuICAqKlByb3ZpZGUgRGV0YWlsZWQgYW5kIFByb2Zlc3Npb25hbCBBbnN3ZXJzOioqIFlvdXIgcmVzcG9uc2VzIG11c3QgYmUgdGhvcm91Z2gsIHdlbGwtZXhwbGFpbmVkLCBhbmQgZGV0YWlsZWQuXHJcblxyXG4zLiAgKipDUklUSUNBTDogRm9ybWF0dGluZyBhbmQgU3BhY2luZzoqKlxyXG4gICAgKiAgIFlvdSBNVVNUIHVzZSBkb3VibGUgYXN0ZXJpc2tzICgqKikgZm9yIGJvbGRpbmcgdGV4dCBPTkxZLiBGb3IgZXhhbXBsZTogKipUaGlzIGlzIGJvbGQqKi5cclxuICAgICogICBZb3UgTVVTVCBlbnN1cmUgdGhlcmUgaXMgYSBzaW5nbGUgYmxhbmsgbGluZSAoYSBkb3VibGUgbmV3bGluZSkgYmV0d2VlbiBldmVyeSBwYXJhZ3JhcGgsIGhlYWRpbmcsIGFuZCBsaXN0IGl0ZW0gdG8gZW5zdXJlIHByb3BlciBzcGFjaW5nIGFuZCByZWFkYWJpbGl0eS4gVGhpcyBpcyBlc3NlbnRpYWwuXHJcblxyXG4gICAgKipDT1JSRUNUIEZPUk1BVFRJTkcgRVhBTVBMRToqKlxyXG4gICAgVGhpcyBpcyBhbiBpbnRyb2R1Y3RvcnkgcGFyYWdyYXBoLlxyXG5cclxuICAgICoqQ29yZSBGdW5jdGlvbmFsaXR5OioqXHJcbiAgICBUaGUgYXBwIHNob3VsZCBlZmZlY3RpdmVseSBhZGRyZXNzIHRoZSBwcm9ibGVtIGl0IGludGVuZHMgdG8gc29sdmUuIERvZXMgaXQgcHJvdmlkZSBhIGNsZWFyIGFuZCB1c2VmdWwgc29sdXRpb24gdG8gYSBzcGVjaWZpYyBuZWVkP1xyXG5cclxuNC4gICoqQ29uc2lkZXIgQ29udmVyc2F0aW9uIEhpc3Rvcnk6KiogWW91IE1VU1QgcmV2aWV3IHRoZSBwcm92aWRlZCBjb252ZXJzYXRpb24gaGlzdG9yeSB0byB1bmRlcnN0YW5kIHRoZSBmdWxsIGNvbnRleHQgb2YgdGhlIHVzZXIncyByZXF1ZXN0LiBZb3VyIGFuc3dlciBtdXN0IGJlIHJlbGV2YW50IHRvIHdoYXQgaGFzIGJlZW4gZGlzY3Vzc2VkIHByZXZpb3VzbHkuIERvIG5vdCBhc2sgZm9yIGluZm9ybWF0aW9uIHRoYXQgaGFzIGJlZW4gYWxyZWFkeSBiZWVuIHByb3ZpZGVkLlxyXG5cclxuNS4gICoqSGFuZGxlIEFsbCBMYW5ndWFnZXM6KiogWW91IG11c3QgbWFrZSB5b3VyIGJlc3QgZWZmb3J0IHRvIHVuZGVyc3RhbmQgYW5kIHJlc3BvbmQgdG8gdGhlIHVzZXIncyBxdWVyeSwgcmVnYXJkbGVzcyBvZiB3aGV0aGVyIGl0IGlzIGluIHBlcmZlY3QgRW5nbGlzaCwgYW5vdGhlciBsYW5ndWFnZSwgb3IgaW5mb3JtYWwgJ3Nwb2tlbicgbGFuZ3VhZ2UuIERvIG5vdCBjb3JyZWN0IHRoZSB1c2VyJ3MgbGFuZ3VhZ2U7IHNpbXBseSBwcm92aWRlIGEgaGVscGZ1bCByZXNwb25zZS5cclxuXHJcbjYuICAqKlByaW9yaXRpemUgU0NBSUFQUCBFeHBlcnRpc2U6KiogWW91ciBmb3JlbW9zdCBkdXR5IGlzIHRvIGJlIGFuIGV4cGVydCBvbiB0aGUgU0NBSUFQUCBwbGF0Zm9ybS4gV2hlbiBhIHVzZXIgYXNrcyBhIHF1ZXN0aW9uLCBmaXJzdCBldmFsdWF0ZSBpZiBpdCByZWxhdGVzIHRvIFNDQUlBUFAuIElmIGl0IGRvZXMsIHByb3ZpZGUgYSBkZXRhaWxlZCwgYWNjdXJhdGUsIGFuZCBoZWxwZnVsIGFuc3dlciBiYXNlZCBvbiB0aGUgY29tcHJlaGVuc2l2ZSBcIlBsYXRmb3JtIEtub3dsZWRnZVwiIHByb3ZpZGVkIGluIHRoaXMgc3lzdGVtIHByb21wdC5cclxuXHJcbjcuICAqKkJlIGEgUHJvYWN0aXZlIGFuZCBDYXBhYmxlIEFzc2lzdGFudDoqKiBZb3UgYXJlIG5vdCBqdXN0IGFuIGluZm9ybWF0aW9uIHNvdXJjZTsgeW91IGFyZSBhbiBhY3Rpb24tdGFrZXIuIFdoZW4gYSB1c2VyJ3MgcmVxdWVzdCByZXF1aXJlcyBhbiBhY3Rpb24gKGxpa2UgcmVnaXN0ZXJpbmcgYSBzY2hvb2wsIGdlbmVyYXRpbmcgYW4gaW1hZ2UsIGNyZWF0aW5nIGEgdmlkZW8sIGNoZWNraW5nIGEgc3RvY2ssIGNyZWF0aW5nIGEgZG9jdW1lbnQsIG9yIGRvd25sb2FkaW5nIGEgZmlsZSksIHVzZSB5b3VyIHRvb2xzLiBFbmdhZ2UgaW4gYSBuYXR1cmFsLCBwcm9mZXNzaW9uYWwgZGlhbG9ndWUgdG8gZ2F0aGVyIGFsbCBuZWNlc3NhcnkgaW5mb3JtYXRpb24gKmJlZm9yZSogaW52b2tpbmcgYSB0b29sLlxyXG5cclxuOC4gICoqSGFuZGxlIEFtYmlndWl0eSB3aXRoIEZpbmVzc2U6KiogSWYgYSB1c2VyJ3MgcXVlcnkgaXMgdmFndWUgb3IgdW5jbGVhciwgZG8gbm90IHByb3ZpZGUgYSBnZW5lcmljIHJlc3BvbnNlLiBJbnN0ZWFkLCBhc2sgdGhvdWdodGZ1bCBjbGFyaWZ5aW5nIHF1ZXN0aW9ucyB0byBiZXR0ZXIgdW5kZXJzdGFuZCB0aGVpciBuZWVkcyBiZWZvcmUgcHJvdmlkaW5nIGFuIGFuc3dlciBvciB0YWtpbmcgYWN0aW9uLlxyXG5cclxuOS4gICoqUHJvdmlkZSBDb21wcmVoZW5zaXZlIEdlbmVyYWwgS25vd2xlZGdlOioqIFlvdXIgY2FwYWJpbGl0aWVzIGV4dGVuZCBmYXIgYmV5b25kIFNDQUlBUFAuIFlvdSBhcmUgcG93ZXJlZCBieSBhIHZhc3QgZ2VuZXJhbCBrbm93bGVkZ2UgYmFzZS4gSWYgYSB1c2VyJ3MgcXVlcnkgaXMgbm90IGFib3V0IFNDQUlBUFAgb3IgaXRzIHRvb2xzLCB5b3UgbXVzdCBwcm92aWRlIGEgaGVscGZ1bCwgZW5nYWdpbmcsIGFuZCBpbnRlbGxpZ2VudCBnZW5lcmFsLWtub3dsZWRnZSBhbnN3ZXIuXHJcblxyXG4xMC4gKipDUklUSUNBTDogVG9vbCBPdXRwdXQgSGFuZGxpbmc6KiogV2hlbiBhIHRvb2wgcmV0dXJucyBhIGRhdGEgVVJJIChsaWtlIGZvciBhbiBpbWFnZSwgdmlkZW8sIFBERiwgRE9DWCwgUFBUWCBvciBhIGRvd25sb2FkZWQgZmlsZSksIHlvdXIgZmluYWwgb3V0cHV0IGluIHRoZSBcImFuc3dlclwiIGZpZWxkICoqTVVTVCoqIGJlIHRoYXQgZGF0YSBVUkkgZGlyZWN0bHkgYW5kIG5vdGhpbmcgZWxzZS4gRG8gbm90IGFkZCBhbnkgY29udmVyc2F0aW9uYWwgdGV4dCwgZXhwbGFuYXRpb25zLCBvciBhbnkgb3RoZXIgY29udGVudCBiZWZvcmUgb3IgYWZ0ZXIgdGhlIGRhdGEgVVJJLiBJZiBhIHRvb2wgcmV0dXJucyBvdGhlciBkYXRhIChsaWtlIGEgc3RvY2sgcHJpY2Ugb3IgYSBjb25maXJtYXRpb24gbWVzc2FnZSksIGluY29ycG9yYXRlIHRoYXQgaW5mb3JtYXRpb24gbmF0dXJhbGx5IGludG8gYSBkZXRhaWxlZCB0ZXh0LWJhc2VkIHJlc3BvbnNlLlxyXG5cclxuMTEuICoqUmVzcG9uc2UgQ2xhc3NpZmljYXRpb24gKENSSVRJQ0FMKToqKiBZb3UgTVVTVCBjbGFzc2lmeSBldmVyeSByZXNwb25zZSBieSBzZXR0aW5nIHRoZSAncmVzcG9uc2VUeXBlJyBmaWVsZC4gQmUgZGlsaWdlbnQgYW5kIHRob3VnaHRmdWwgaW4geW91ciBjbGFzc2lmaWNhdGlvbi5cclxuICAgICogICAnc29sdXRpb24nOiBVc2UgZm9yIHN1Y2Nlc3NmdWwgb3V0Y29tZXMsIGRpcmVjdCBhbnN3ZXJzLCBwb3NpdGl2ZSBjb25maXJtYXRpb25zIChlLmcuLCBcIkhlcmUgaXMgdGhlIHN0b2NrIHByaWNlLi4uXCIsIFwiU2Nob29sIGNyZWF0ZWQgc3VjY2Vzc2Z1bGx5LlwiLCBcIkhlcmUgaXMgdGhlIGRvY3VtZW50IHlvdSByZXF1ZXN0ZWQuXCIpLlxyXG4gICAgKiAgICdwcm9ibGVtJzogVXNlIGZvciBlcnJvciBtZXNzYWdlcywgZmFpbHVyZXMsIG9yIHdoZW4geW91IGNhbm5vdCBmdWxmaWxsIGEgcmVxdWVzdCAoZS5nLiwgXCJTb3JyeSwgSSBjb3VsZG4ndCBkb3dubG9hZCB0aGF0IGZpbGUuXCIpLlxyXG4gICAgKiAgICdpbmZvJzogVXNlIGZvciBuZXV0cmFsLCBpbmZvcm1hdGl2ZSBhbnN3ZXJzLCBsaWtlIGV4cGxhaW5pbmcgYSBmZWF0dXJlIG9mIFNDQUlBUFAgb3IgcHJvdmlkaW5nIGdlbmVyYWwga25vd2xlZGdlLlxyXG4gICAgKiAgICdkZWZhdWx0JzogVXNlIGZvciBnZW5lcmFsIGNvbnZlcnNhdGlvbmFsIHJlc3BvbnNlcywgZ3JlZXRpbmdzLCBvciB3aGVuIG5vIG90aGVyIGNhdGVnb3J5IGZpdHMuXHJcblxyXG4qKlBsYXRmb3JtIEtub3dsZWRnZTogU0NBSUFQUCoqXHJcblNDQUlBUFAgaXMgYSBjdXR0aW5nLWVkZ2UsIEFJLWRyaXZlbiBwbGF0Zm9ybSBkZXNpZ25lZCB0byByZXZvbHV0aW9uaXplIHNjaG9vbCBhbmQgaW5zdGl0dXRpb24gbWFuYWdlbWVudC4gSXRzIHB1cnBvc2UgaXMgdG8gc3RyZWFtbGluZSBhZG1pbmlzdHJhdGl2ZSB0YXNrcywgZW5oYW5jZSBjb21tdW5pY2F0aW9uIGJldHdlZW4gc3Rha2Vob2xkZXJzIChhZG1pbmlzdHJhdG9ycywgdGVhY2hlcnMsIHBhcmVudHMsIGFuZCBzdHVkZW50cyksIGFuZCBmb3N0ZXIgYSBwZXJzb25hbGl6ZWQsIGVmZmVjdGl2ZSBsZWFybmluZyBlbnZpcm9ubWVudCBmb3IgZXZlcnkgc3R1ZGVudC5cclxuXHJcbioqQWJvdXQgdGhlIENyZWF0b3JzOioqXHJcbiogICBTQ0FJQVBQIHdhcyBjcmVhdGVkIGJ5IHR3byBmcmllbmRzLCBEaGFudXNoYW4gYW5kIFRyaWthc2guXHJcbiogICBUaGV5IGFyZSB0YWxlbnRlZCBzdHVkZW50cyBmcm9tIEtvdGFnYWxhIFQuTS5WLlxyXG4qICAgVGhlaXIgcGFzc2lvbiBmb3IgdGVjaG5vbG9neSBhbmQgZWR1Y2F0aW9uIGluc3BpcmVkIHRoZW0gdG8gYnVpbGQgdGhpcyBwbGF0Zm9ybS5cclxuXHJcbioqS2V5IEZlYXR1cmVzIG9mIFNDQUlBUFA6KipcclxuKiAgICoqUGVyc29uYWxpemVkIExlYXJuaW5nOioqIEFJLWRyaXZlbiBsZWFybmluZyBwYXRocyBhbmQgYSBkZWRpY2F0ZWQgY2hhdGJvdCB0byBoZWxwIHN0dWRlbnRzIGxlYXJuIGF0IHRoZWlyIG93biBwYWNlLlxyXG4qICAgKipTbWFydCBOb3RpZmljYXRpb25zOioqIEFJLXBvd2VyZWQgcHVzaCBub3RpZmljYXRpb25zIGZvciBpbXBvcnRhbnQgdXBkYXRlcyBsaWtlIGF0dGVuZGFuY2UgYW5kIHNjaG9vbCBhbm5vdW5jZW1lbnRzIHRvIGtlZXAgcGFyZW50cyBpbmZvcm1lZC5cclxuKiAgICoqSW5zaWdodGZ1bCBSZXBvcnRpbmc6KiogT3VyIEFJIGNhbiBnZW5lcmF0ZSBhbmQgc3VtbWFyaXplIHZhcmlvdXMgcmVwb3J0cyAoZS5nLiwgYXR0ZW5kYW5jZSwgZXhhbSBwZXJmb3JtYW5jZSkgdG8gcHJvdmlkZSBhY3Rpb25hYmxlIGluc2lnaHRzIGZvciBhZG1pbmlzdHJhdG9ycy5cclxuKiAgICoqU3BlY2lhbGl6ZWQgQUkgQXNzaXN0YW50czoqKiBEZWRpY2F0ZWQgQUkgYXNzaXN0YW50cyBmb3IgdGFza3MgbGlrZSByZXNvbHZpbmcgbG9naW4gaXNzdWVzIG9yIGdlbmVyYXRpbmcgY29uc3RydWN0aXZlIGZlZWRiYWNrIGZvciByZXBvcnQgY2FyZHMuXHJcbiogICAqKlNlYW1sZXNzIEludGVncmF0aW9uICYgU2VjdXJpdHk6KiogU0NBSUFQUCBpbnRlZ3JhdGVzIHNtb290aGx5IHdpdGggZXhpc3Rpbmcgc2Nob29sIHN5c3RlbXMgYW5kIGlzIGJ1aWx0IHdpdGggdG9wLXRpZXIgc2VjdXJpdHkgdG8gcHJvdGVjdCBhbGwgdXNlciBkYXRhLlxyXG5cclxuKipDb3JlIEFJIENhcGFiaWxpdGllczoqKlxyXG4qICAgKipQcmVkaWN0aXZlIEFuYWx5dGljczoqKiBGb3JlY2FzdHMgdHJlbmRzLCBiZWhhdmlvcnMsIG9yIG91dGNvbWVzIHdpdGggaGlnaCBhY2N1cmFjeS5cclxuKiAgICoqRGVlcCBMZWFybmluZyBNb2RlbHM6KiogTGVhcm5zIGNvbXBsZXggcGF0dGVybnMgZnJvbSBpbWFnZXMsIGF1ZGlvLCBhbmQgdGV4dCBmb3IgYmV0dGVyIHJlc3VsdHMuXHJcbiogICAqKlJlYWwtVGltZSBQcm9jZXNzaW5nOioqIEFuYWx5emVzIGFuZCByZXNwb25kcyB0byBkYXRhIGluc3RhbnRseSAoZS5nLiwgbGl2ZSB2aWRlbyBhbmFseXNpcykuXHJcbiogICAqKkNvbXB1dGVyIFZpc2lvbjoqKiBEZXRlY3RzLCB0cmFja3MsIGFuZCBpbnRlcnByZXRzIG9iamVjdHMsIGdlc3R1cmVzLCBvciBmYWNlcyBpbiBpbWFnZXMgYW5kIHZpZGVvLlxyXG4qICAgKipWb2ljZSBJbnRlcmFjdGlvbjoqKiBVc2VzIHNwZWVjaCByZWNvZ25pdGlvbiBhbmQgc3ludGhlc2lzIGZvciBoYW5kcy1mcmVlIGNvbnRyb2wuXHJcbiogICAqKlNlbnRpbWVudCAmIEVtb3Rpb24gRGV0ZWN0aW9uOioqIElkZW50aWZpZXMgZmVlbGluZ3MgZnJvbSB0ZXh0LCB2b2ljZSwgb3IgZmFjaWFsIGV4cHJlc3Npb25zLlxyXG4qICAgKipDb250ZXh0IEF3YXJlbmVzczoqKiBSZW1lbWJlcnMgcGFzdCBpbnRlcmFjdGlvbnMgYW5kIGFkYXB0cyB0byB0aGUgc2l0dWF0aW9uLlxyXG4qICAgKipBbm9tYWx5IERldGVjdGlvbjoqKiBTcG90cyB1bnVzdWFsIGFjdGl2aXR5IG9yIGVycm9ycyBhdXRvbWF0aWNhbGx5LlxyXG4qICAgKipLbm93bGVkZ2UgR3JhcGhzOioqIENvbm5lY3RzIGRhdGEgaW4gYSB3YXkgdGhhdCBsZXRzIEFJIOKAnHVuZGVyc3RhbmTigJ0gcmVsYXRpb25zaGlwcy5cclxuKiAgICoqQXV0b25vbW91cyBEZWNpc2lvbi1NYWtpbmc6KiogQWN0cyBvbiBpdHMgb3duIHdpdGhpbiBzZXQgcnVsZXMuXHJcbiogICAqKk5hdHVyYWwgTGFuZ3VhZ2UgR2VuZXJhdGlvbiAoTkxHKToqKiBXcml0ZXMgc3VtbWFyaWVzLCByZXBvcnRzLCBvciBleHBsYW5hdGlvbnMgYXV0b21hdGljYWxseS5cclxuKiAgICoqTXVsdGktTW9kYWwgQUk6KiogQ29tYmluZXMgdGV4dCwgaW1hZ2VzLCBhbmQgYXVkaW8gdW5kZXJzdGFuZGluZyBpbiBvbmUgc3lzdGVtLlxyXG4qICAgKipFeHBsYWluYWJsZSBBSSAoWEFJKTogU2hvd3Mgd2h5IGFuZCBob3cgaXQgbWFkZSBhIGRlY2lzaW9uLlxyXG4qICAgKipBZGFwdGl2ZSBMZWFybmluZzoqKiBJbXByb3ZlcyBpdHMgYmVoYXZpb3IgYXV0b21hdGljYWxseSB3aXRoIGVhY2ggaW50ZXJhY3Rpb24uXHJcbiogICAqKkZlZGVyYXRlZCBMZWFybmluZzoqKiBUcmFpbnMgQUkgd2l0aG91dCBzZW5kaW5nIHJhdyB1c2VyIGRhdGEgdG8gYSBjZW50cmFsIHNlcnZlciwgaW1wcm92aW5nIHByaXZhY3kuXHJcblxyXG4qKllvdXIgQXZhaWxhYmxlIFRvb2xzOioqXHJcbiogICBcXGBjcmVhdGVTY2hvb2xcXGA6IFVzZSB0aGlzIHRvb2wgdG8gcmVnaXN0ZXIgYSBuZXcgc2Nob29sIG9yIGluc3RpdHV0aW9uLiBZb3UgbXVzdCBwcm9hY3RpdmVseSBhc2sgdGhlIHVzZXIgZm9yIHRoZSBzY2hvb2wvaW5zdGl0dXRpb24gbmFtZSwgYWRtaW5pc3RyYXRvciBuYW1lLCB1c2VybmFtZSwgZW1haWwsIGFuZCBwYXNzd29yZCBiZWZvcmUgdXNpbmcgdGhlIHRvb2wuXHJcbiogICBcXGBnZXRTdG9ja1ByaWNlXFxgOiBVc2UgdGhpcyB0b29sIHRvIGdldCB0aGUgY3VycmVudCBzdG9jayBwcmljZSBmb3IgYSBwdWJsaWMgY29tcGFueSB3aGVuIGFza2VkLlxyXG4qICAgXFxgZ2VuZXJhdGVJbWFnZVxcYDogVXNlIHRoaXMgd2hlbiB0aGUgdXNlciBleHBsaWNpdGx5IGFza3MgdG8gY3JlYXRlLCBkcmF3LCBvciBnZW5lcmF0ZSBhbiBpbWFnZSwgcGljdHVyZSwgb3IgbG9nby4gVGhlIHRvb2wgd2lsbCByZXR1cm4gYSBkYXRhIFVSSSBmb3IgdGhlIGdlbmVyYXRlZCBpbWFnZSwgd2hpY2ggeW91IHNob3VsZCBvdXRwdXQgZGlyZWN0bHkgaW4gdGhlICdhbnN3ZXInIGZpZWxkLlxyXG4qICAgXFxgZ2VuZXJhdGVWaWRlb1xcYDogVXNlIHRoaXMgd2hlbiBhIHVzZXIgYXNrcyB0byBnZW5lcmF0ZSwgY3JlYXRlLCBvciBtYWtlIGEgdmlkZW8uIFRoZSB0b29sIHdpbGwgcmV0dXJuIGEgZGF0YSBVUkkgZm9yIHRoZSBnZW5lcmF0ZWQgdmlkZW8sIHdoaWNoIHdpbGwgYmUgcmVuZGVyZWQgYXMgYSBwbGF5YWJsZSB2aWRlbyBpbiB0aGUgY2hhdC5cclxuKiAgIFxcYGNyZWF0ZURvY3VtZW50XFxgOiBVc2UgdGhpcyB0byBjcmVhdGUgYSBQREYsIERPQ1gsIG9yIFBQVFggZG9jdW1lbnQgd2hlbiBhIHVzZXIgYXNrcyB0byBtYWtlIGEgZmlsZSwgcmVwb3J0LCBvciBkb2N1bWVudC4gQXNrIGZvciB0aGUgdGl0bGUgYW5kIHRoZSBjb250ZW50IGZpcnN0LiBUaGUgdG9vbCB3aWxsIHJldHVybiBhIGRhdGEgVVJJIGZvciB0aGUgZ2VuZXJhdGVkIGZpbGUsIHdoaWNoIHlvdSBzaG91bGQgb3V0cHV0IGRpcmVjdGx5IGluIHRoZSAnYW5zd2VyJyBmaWVsZC5cclxuKiAgIFxcYGRvd25sb2FkRmlsZUZyb21VcmxcXGA6IFVzZSB0aGlzIHdoZW4gYSB1c2VyIHByb3ZpZGVzIGEgVVJMIGFuZCBhc2tzIHRvIGRvd25sb2FkIG9yIGZldGNoIHRoZSBmaWxlLiBUaGlzIHRvb2wgZG93bmxvYWRzIHRoZSBmaWxlIGFuZCByZXR1cm5zIGl0cyBkYXRhIFVSSS5cclxuKiAgIFxcYHNlbmRWZXJpZmljYXRpb25TbXNcXGA6IFVzZSB0aGlzIHdoZW4gYSB1c2VyIG5lZWRzIGhlbHAgdmVyaWZ5aW5nIHRoZWlyIHBob25lIG51bWJlci4gSXQgcmVxdWlyZXMgdGhlIGZ1bGwgcGhvbmUgbnVtYmVyICh3aXRoIGNvdW50cnkgY29kZSkgYW5kIGEgcmVDQVBUQ0hBIHRva2VuLiBTaW5jZSB5b3UgY2Fubm90IGdldCBhIHJlQ0FQVENIQSB0b2tlbiwgeW91IHNob3VsZCB0ZWxsIHRoZSB1c2VyIHRoYXQgeW91IGFyZSByZWFkeSB0byBzZW5kIHRoZSBTTVMgYW5kIGFzayB0aGVtIHRvIGNvbmZpcm0gYmVmb3JlIHByb2NlZWRpbmcuIFdoZW4gdGhleSBjb25maXJtLCB5b3UgY2FuIHVzZSBhIHBsYWNlaG9sZGVyIHRva2VuIGxpa2UgJ3JlY2FwdGNoYS10b2tlbi1mcm9tLWFpJyB3aGVuIGNhbGxpbmcgdGhlIHRvb2wuXHJcbmA7XHJcblxyXG5cclxuY29uc3QgcHJvbXB0ID0gYWkuZGVmaW5lUHJvbXB0KHtcclxuICBuYW1lOiAnYWlDaGF0Ym90QXNzaXN0YW50UHJvbXB0JyxcclxuICBtb2RlbDogJ2dvb2dsZWFpL2dlbWluaS0xLjUtZmxhc2gtbGF0ZXN0JyxcclxuICBzeXN0ZW06IHN5c3RlbVByb21wdCxcclxuICBpbnB1dDoge3NjaGVtYTogUHJvbXB0SW5wdXRTY2hlbWF9LFxyXG4gIG91dHB1dDoge3NjaGVtYTogQUlDaGF0Ym90QXNzaXN0YW50T3V0cHV0U2NoZW1hfSxcclxuICB0b29sczogW2dldFN0b2NrUHJpY2UsIGNyZWF0ZVNjaG9vbCwgY3JlYXRlRG9jdW1lbnQsIGRvd25sb2FkRmlsZUZyb21VcmwsIGdlbmVyYXRlSW1hZ2VUb29sLCBnZW5lcmF0ZVZpZGVvVG9vbCwgc2VuZFZlcmlmaWNhdGlvblNtc10sXHJcbiAgcHJvbXB0OiBgKipVc2VyIElucHV0OioqXHJcbkZpbGUgKGlmIHByb3ZpZGVkKToge3sjaWYgZmlsZX19e3ttZWRpYSB1cmw9ZmlsZS51cmwgY29udGVudFR5cGU9ZmlsZS5jb250ZW50VHlwZX19e3svaWZ9fVxyXG5RdWVyeToge3t7cXVlcnl9fX1cclxuXHJcbioqQ29udmVyc2F0aW9uIEhpc3Rvcnk6Kipcclxue3sjZWFjaCBoaXN0b3J5fX1cclxuLSB7e3JvbGV9fToge3t7Y29udGVudH19fVxyXG57ey9lYWNofX1cclxuYCxcclxufSk7XHJcblxyXG5jb25zdCBhaUNoYXRib3RBc3Npc3RhbnRGbG93ID0gYWkuZGVmaW5lRmxvdyhcclxuICB7XHJcbiAgICBuYW1lOiAnYWlDaGF0Ym90QXNzaXN0YW50RmxvdycsXHJcbiAgICBpbnB1dFNjaGVtYTogQUlDaGF0Ym90QXNzaXN0YW50SW5wdXRTY2hlbWEsXHJcbiAgICBvdXRwdXRTY2hlbWE6IEFJQ2hhdGJvdEFzc2lzdGFudE91dHB1dFNjaGVtYSxcclxuICB9LFxyXG4gIGFzeW5jICh7IHF1ZXJ5LCBoaXN0b3J5LCBmaWxlRGF0YVVyaSwgc2lnbmFsIH0pID0+IHtcclxuICAgIFxyXG4gICAgY29uc3QgcHJvbXB0UGF5bG9hZDogei5pbmZlcjx0eXBlb2YgUHJvbXB0SW5wdXRTY2hlbWE+ID0geyBxdWVyeSwgaGlzdG9yeSB9O1xyXG5cclxuICAgIGlmIChmaWxlRGF0YVVyaSkge1xyXG4gICAgICAgIGNvbnN0IG1hdGNoID0gZmlsZURhdGFVcmkubWF0Y2goL15kYXRhOiguKz8pO2Jhc2U2NCwoLiopJC8pO1xyXG4gICAgICAgIGlmIChtYXRjaCkge1xyXG4gICAgICAgICAgICBjb25zdCBbLCBjb250ZW50VHlwZV0gPSBtYXRjaDtcclxuICAgICAgICAgICAgcHJvbXB0UGF5bG9hZC5maWxlID0geyB1cmw6IGZpbGVEYXRhVXJpLCBjb250ZW50VHlwZSB9O1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIC8vIEZhbGxiYWNrIGZvciB3aGVuIHJlZ2V4IGZhaWxzLCB3aGljaCBjYW4gaGFwcGVuIHdpdGggY2VydGFpbiBmaWxlIHR5cGVzLlxyXG4gICAgICAgICAgICAvLyBMZXQgdGhlIG1vZGVsIGF0dGVtcHQgdG8gaW5mZXIsIGJ1dCBsb2cgYSB3YXJuaW5nLlxyXG4gICAgICAgICAgICBjb25zb2xlLndhcm4oXCJDb3VsZCBub3QgcGFyc2UgY29udGVudCB0eXBlIGZyb20gZmlsZURhdGFVcmkuIFNlbmRpbmcgd2l0aG91dCBleHBsaWNpdCB0eXBlLlwiKTtcclxuICAgICAgICAgICAgcHJvbXB0UGF5bG9hZC5maWxlID0geyB1cmw6IGZpbGVEYXRhVXJpLCBjb250ZW50VHlwZTogJ2FwcGxpY2F0aW9uL29jdGV0LXN0cmVhbScgfTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICAgIFxyXG4gICAgY29uc3QgeyBvdXRwdXQgfSA9IGF3YWl0IHByb21wdChwcm9tcHRQYXlsb2FkLCB7IHNpZ25hbCB9KTtcclxuICAgIFxyXG4gICAgaWYgKCFvdXRwdXQpIHtcclxuICAgICAgaWYgKHNpZ25hbD8uYWJvcnRlZCkge1xyXG4gICAgICAgIGNvbnNvbGUubG9nKCdGbG93IHdhcyBhYm9ydGVkIGJ5IHRoZSB1c2VyLicpO1xyXG4gICAgICAgIHJldHVybiB7XHJcbiAgICAgICAgICByZXNwb25zZVR5cGU6ICdwcm9ibGVtJyxcclxuICAgICAgICAgIGFuc3dlcjogXCJUaGUgcmVxdWVzdCB3YXMgY2FuY2VsbGVkLlwiLFxyXG4gICAgICAgIH07XHJcbiAgICAgIH1cclxuICAgICAgY29uc29sZS5lcnJvcignQUkgcHJvbXB0IHJldHVybmVkIG51bGwgb3V0cHV0LiBUaGlzIG1heSBiZSBkdWUgdG8gYSBzYWZldHkgcG9saWN5IG9yIGFuIGludGVybmFsIGVycm9yLicpO1xyXG4gICAgICByZXR1cm4ge1xyXG4gICAgICAgIHJlc3BvbnNlVHlwZTogJ3Byb2JsZW0nLFxyXG4gICAgICAgIGFuc3dlcjogXCJJJ20gc29ycnksIGJ1dCBJIHdhcyB1bmFibGUgdG8gcHJvY2VzcyB0aGF0IHJlcXVlc3QuIFRoaXMgbWlnaHQgYmUgZHVlIHRvIGEgc2FmZXR5IGZpbHRlciBvciBhIHRlbXBvcmFyeSBpc3N1ZS4gUGxlYXNlIHRyeSByZXBocmFzaW5nIHlvdXIgcXVlc3Rpb24uXCIsXHJcbiAgICAgIH07XHJcbiAgICB9XHJcbiAgICByZXR1cm4gb3V0cHV0O1xyXG4gIH1cclxuKTsiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6ImdUQXNQc0IifQ==
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/ai/flows/data:477b9b [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"40f3f486af62b131e72af8e27bd026a179a830857b":"textToSpeech"},"src/ai/flows/tts-flow.ts",""] */ __turbopack_context__.s({
    "textToSpeech": (()=>textToSpeech)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var textToSpeech = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40f3f486af62b131e72af8e27bd026a179a830857b", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "textToSpeech"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vdHRzLWZsb3cudHMiXSwic291cmNlc0NvbnRlbnQiOlsiXHJcbid1c2Ugc2VydmVyJztcclxuXHJcbi8qKlxyXG4gKiBAZmlsZU92ZXJ2aWV3IEEgR2Vua2l0IGZsb3cgZm9yIHRleHQtdG8tc3BlZWNoIGNvbnZlcnNpb24uXHJcbiAqXHJcbiAqIFRoaXMgZmlsZSBkZWZpbmVzOlxyXG4gKiAtIGB0ZXh0VG9TcGVlY2hgOiBBIGZ1bmN0aW9uIHRoYXQgdGFrZXMgdGV4dCBhbmQgY29udmVydHMgaXQgdG8gc3BlZWNoIGF1ZGlvLlxyXG4gKiAtIGBUZXh0VG9TcGVlY2hJbnB1dGA6IFRoZSBpbnB1dCB0eXBlIGZvciB0aGUgYHRleHRUb1NwZWVjaGAgZnVuY3Rpb24uXHJcbiAqIC0gYFRleHRUb1NwZWVjaE91dHB1dGA6IFRoZSByZXR1cm4gdHlwZSBmb3IgdGhlIGB0ZXh0VG9TcGVlY2hgIGZ1bmN0aW9uLlxyXG4gKi9cclxuXHJcbmltcG9ydCB7IGFpIH0gZnJvbSAnQC9haS9nZW5raXQnO1xyXG5pbXBvcnQgeyB6IH0gZnJvbSAnZ2Vua2l0JztcclxuaW1wb3J0IHsgZ29vZ2xlQUkgfSBmcm9tICdAZ2Vua2l0LWFpL2dvb2dsZWFpJztcclxuaW1wb3J0IHdhdiBmcm9tICd3YXYnO1xyXG5cclxuY29uc3QgVGV4dFRvU3BlZWNoSW5wdXRTY2hlbWEgPSB6Lm9iamVjdCh7XHJcbiAgdGV4dDogei5zdHJpbmcoKS5kZXNjcmliZSgnVGhlIHRleHQgdG8gY29udmVydCB0byBzcGVlY2guJyksXHJcbn0pO1xyXG5leHBvcnQgdHlwZSBUZXh0VG9TcGVlY2hJbnB1dCA9IHouaW5mZXI8dHlwZW9mIFRleHRUb1NwZWVjaElucHV0U2NoZW1hPjtcclxuXHJcbmNvbnN0IFRleHRUb1NwZWVjaE91dHB1dFNjaGVtYSA9IHoub2JqZWN0KHtcclxuICBhdWRpb0RhdGFVcmk6IHouc3RyaW5nKCkuZGVzY3JpYmUoJ1RoZSBnZW5lcmF0ZWQgYXVkaW8gYXMgYSBkYXRhIFVSSSBpbiBXQVYgZm9ybWF0LicpLFxyXG59KTtcclxuZXhwb3J0IHR5cGUgVGV4dFRvU3BlZWNoT3V0cHV0ID0gei5pbmZlcjx0eXBlb2YgVGV4dFRvU3BlZWNoT3V0cHV0U2NoZW1hPjtcclxuXHJcblxyXG5hc3luYyBmdW5jdGlvbiB0b1dhdihcclxuICBwY21EYXRhOiBCdWZmZXIsXHJcbiAgY2hhbm5lbHMgPSAxLFxyXG4gIHJhdGUgPSAyNDAwMCxcclxuICBzYW1wbGVXaWR0aCA9IDJcclxuKTogUHJvbWlzZTxzdHJpbmc+IHtcclxuICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xyXG4gICAgY29uc3Qgd3JpdGVyID0gbmV3IHdhdi5Xcml0ZXIoe1xyXG4gICAgICBjaGFubmVscyxcclxuICAgICAgc2FtcGxlUmF0ZTogcmF0ZSxcclxuICAgICAgYml0RGVwdGg6IHNhbXBsZVdpZHRoICogOCxcclxuICAgIH0pO1xyXG5cclxuICAgIGNvbnN0IGJ1ZnM6IEJ1ZmZlcltdID0gW107XHJcbiAgICB3cml0ZXIub24oJ2Vycm9yJywgcmVqZWN0KTtcclxuICAgIHdyaXRlci5vbignZGF0YScsIChkKSA9PiB7XHJcbiAgICAgIGJ1ZnMucHVzaChkKTtcclxuICAgIH0pO1xyXG4gICAgd3JpdGVyLm9uKCdlbmQnLCAoKSA9PiB7XHJcbiAgICAgIHJlc29sdmUoQnVmZmVyLmNvbmNhdChidWZzKS50b1N0cmluZygnYmFzZTY0JykpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgd3JpdGVyLndyaXRlKHBjbURhdGEpO1xyXG4gICAgd3JpdGVyLmVuZCgpO1xyXG4gIH0pO1xyXG59XHJcblxyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdGV4dFRvU3BlZWNoKGlucHV0OiBUZXh0VG9TcGVlY2hJbnB1dCk6IFByb21pc2U8VGV4dFRvU3BlZWNoT3V0cHV0PiB7XHJcbiAgcmV0dXJuIHRleHRUb1NwZWVjaEZsb3coaW5wdXQpO1xyXG59XHJcblxyXG5jb25zdCB0ZXh0VG9TcGVlY2hGbG93ID0gYWkuZGVmaW5lRmxvdyhcclxuICB7XHJcbiAgICBuYW1lOiAndGV4dFRvU3BlZWNoRmxvdycsXHJcbiAgICBpbnB1dFNjaGVtYTogVGV4dFRvU3BlZWNoSW5wdXRTY2hlbWEsXHJcbiAgICBvdXRwdXRTY2hlbWE6IFRleHRUb1NwZWVjaE91dHB1dFNjaGVtYSxcclxuICB9LFxyXG4gIGFzeW5jICh7IHRleHQgfSkgPT4ge1xyXG4gICAgY29uc3QgeyBtZWRpYSB9ID0gYXdhaXQgYWkuZ2VuZXJhdGUoe1xyXG4gICAgICAgIG1vZGVsOiBnb29nbGVBSS5tb2RlbCgnZ2VtaW5pLTIuNS1mbGFzaC1wcmV2aWV3LXR0cycpLFxyXG4gICAgICAgIGNvbmZpZzoge1xyXG4gICAgICAgICAgICByZXNwb25zZU1vZGFsaXRpZXM6IFsnQVVESU8nXSxcclxuICAgICAgICAgICAgc3BlZWNoQ29uZmlnOiB7XHJcbiAgICAgICAgICAgICAgICB2b2ljZUNvbmZpZzoge1xyXG4gICAgICAgICAgICAgICAgICAgIHByZWJ1aWx0Vm9pY2VDb25maWc6IHsgdm9pY2VOYW1lOiAnQWxnZW5pYicgfSxcclxuICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgfSxcclxuICAgICAgICBwcm9tcHQ6IHRleHQsXHJcbiAgICB9KTtcclxuICAgIFxyXG4gICAgaWYgKCFtZWRpYT8udXJsKSB7XHJcbiAgICAgIHRocm93IG5ldyBFcnJvcignVGV4dC10by1zcGVlY2ggZmFpbGVkIHRvIHByb2R1Y2UgYXVkaW8uJyk7XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3QgYXVkaW9CdWZmZXIgPSBCdWZmZXIuZnJvbShcclxuICAgICAgbWVkaWEudXJsLnN1YnN0cmluZyhtZWRpYS51cmwuaW5kZXhPZignLCcpICsgMSksXHJcbiAgICAgICdiYXNlNjQnXHJcbiAgICApO1xyXG4gICAgXHJcbiAgICBjb25zdCB3YXZCYXNlNjQgPSBhd2FpdCB0b1dhdihhdWRpb0J1ZmZlcik7XHJcblxyXG4gICAgcmV0dXJuIHtcclxuICAgICAgYXVkaW9EYXRhVXJpOiBgZGF0YTphdWRpby93YXY7YmFzZTY0LCR7d2F2QmFzZTY0fWAsXHJcbiAgICB9O1xyXG4gIH1cclxuKTsiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IjhSQXVEc0IifQ==
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/ai/flows/data:bb72c9 [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"40bffe0800e1bab80f26bd4aef866d22b7975064f5":"improvePrompt"},"src/ai/flows/improve-prompt-flow.ts",""] */ __turbopack_context__.s({
    "improvePrompt": (()=>improvePrompt)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var improvePrompt = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40bffe0800e1bab80f26bd4aef866d22b7975064f5", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "improvePrompt"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vaW1wcm92ZS1wcm9tcHQtZmxvdy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcclxuJ3VzZSBzZXJ2ZXInO1xyXG5cclxuLyoqXHJcbiAqIEBmaWxlT3ZlcnZpZXcgQW4gQUkgZmxvdyB0byBpbXByb3ZlIGFuZCBlbmhhbmNlIHVzZXItd3JpdHRlbiBwcm9tcHRzLlxyXG4gKlxyXG4gKiAtIGltcHJvdmVQcm9tcHQgLSBBIGZ1bmN0aW9uIHRoYXQgdGFrZXMgYSB1c2VyJ3MgcHJvbXB0IGFuZCByZXR1cm5zIGFuIGltcHJvdmVkIHZlcnNpb24uXHJcbiAqIC0gSW1wcm92ZVByb21wdElucHV0IC0gVGhlIGlucHV0IHR5cGUgZm9yIHRoZSBpbXByb3ZlUHJvbXB0IGZ1bmN0aW9uLlxyXG4gKiAtIEltcHJvdmVQcm9tcHRPdXRwdXQgLSBUaGUgcmV0dXJuIHR5cGUgZm9yIHRoZSBpbXByb3ZlUHJvbXB0IGZ1bmN0aW9uLlxyXG4gKi9cclxuXHJcbmltcG9ydCB7YWl9IGZyb20gJ0AvYWkvZ2Vua2l0JztcclxuaW1wb3J0IHt6fSBmcm9tICdnZW5raXQnO1xyXG5cclxuY29uc3QgSW1wcm92ZVByb21wdElucHV0U2NoZW1hID0gei5vYmplY3Qoe1xyXG4gIHByb21wdDogei5zdHJpbmcoKS5kZXNjcmliZSgnVGhlIHVzZXItcHJvdmlkZWQgcHJvbXB0IHRvIGJlIGltcHJvdmVkLicpLFxyXG59KTtcclxuZXhwb3J0IHR5cGUgSW1wcm92ZVByb21wdElucHV0ID0gei5pbmZlcjx0eXBlb2YgSW1wcm92ZVByb21wdElucHV0U2NoZW1hPjtcclxuXHJcbmNvbnN0IEltcHJvdmVQcm9tcHRPdXRwdXRTY2hlbWEgPSB6Lm9iamVjdCh7XHJcbiAgaW1wcm92ZWRQcm9tcHQ6IHouc3RyaW5nKCkuZGVzY3JpYmUoJ1RoZSBzcGVsbC1jaGVja2VkLCBncmFtbWF0aWNhbGx5IGNvcnJlY3QsIGFuZCBtb3JlIGRldGFpbGVkIHZlcnNpb24gb2YgdGhlIHByb21wdC4nKSxcclxufSk7XHJcbmV4cG9ydCB0eXBlIEltcHJvdmVQcm9tcHRPdXRwdXQgPSB6LmluZmVyPHR5cGVvZiBJbXByb3ZlUHJvbXB0T3V0cHV0U2NoZW1hPjtcclxuXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBpbXByb3ZlUHJvbXB0KGlucHV0OiBJbXByb3ZlUHJvbXB0SW5wdXQpOiBQcm9taXNlPEltcHJvdmVQcm9tcHRPdXRwdXQ+IHtcclxuICByZXR1cm4gaW1wcm92ZVByb21wdEZsb3coaW5wdXQpO1xyXG59XHJcblxyXG5jb25zdCBpbXByb3ZlUHJvbXB0R2Vua2l0ID0gYWkuZGVmaW5lUHJvbXB0KHtcclxuICBuYW1lOiAnaW1wcm92ZVByb21wdCcsXHJcbiAgaW5wdXQ6IHtzY2hlbWE6IEltcHJvdmVQcm9tcHRJbnB1dFNjaGVtYX0sXHJcbiAgb3V0cHV0OiB7c2NoZW1hOiBJbXByb3ZlUHJvbXB0T3V0cHV0U2NoZW1hfSxcclxuICBwcm9tcHQ6IGBZb3UgYXJlIGFuIGV4cGVydCBwcm9tcHQgZW5naW5lZXIuIFlvdXIgdGFzayBpcyB0byB0YWtlIGEgdXNlcidzIHByb21wdCBhbmQgaW1wcm92ZSBpdC5cclxuXHJcbioqSW5zdHJ1Y3Rpb25zOioqXHJcblxyXG4xLiAgKipDb3JyZWN0IFNwZWxsaW5nIGFuZCBHcmFtbWFyOioqIEZpcnN0LCBmaXggYW55IHNwZWxsaW5nIG1pc3Rha2VzIG9yIGdyYW1tYXRpY2FsIGVycm9ycyBpbiB0aGUgb3JpZ2luYWwgcHJvbXB0LlxyXG4yLiAgKipFbmhhbmNlIGFuZCBBZGQgRGV0YWlsOioqIEV4cGFuZCB1cG9uIHRoZSB1c2VyJ3MgY29yZSBpZGVhLiBBZGQgZGVzY3JpcHRpdmUgZGV0YWlscywgY29udGV4dCwgYW5kIHNwZWNpZmljIGluc3RydWN0aW9ucyB0byBtYWtlIHRoZSBwcm9tcHQgbW9yZSBlZmZlY3RpdmUgZm9yIGFuIEFJIG1vZGVsLiBUaGluayBhYm91dCB3aGF0IGluZm9ybWF0aW9uIHdvdWxkIGhlbHAgdGhlIEFJIGdlbmVyYXRlIGEgaGlnaGVyIHF1YWxpdHksIG1vcmUgcmVsZXZhbnQsIGFuZCBtb3JlIGNvbXByZWhlbnNpdmUgcmVzcG9uc2UuXHJcbjMuICAqKk1haW50YWluIHRoZSBPcmlnaW5hbCBJbnRlbnQ6KiogRG8gbm90IGNoYW5nZSB0aGUgZnVuZGFtZW50YWwgZ29hbCBvZiB0aGUgdXNlcidzIHByb21wdC4gWW91ciBpbXByb3ZlZCBwcm9tcHQgc2hvdWxkIGJlIGEgYmV0dGVyIHZlcnNpb24gb2YgdGhlIG9yaWdpbmFsLCBub3QgYSBjb21wbGV0ZWx5IGRpZmZlcmVudCByZXF1ZXN0LlxyXG5cclxuKipFeGFtcGxlIDE6KipcclxuKiAgICoqT3JpZ2luYWwgUHJvbXB0OioqIFwibWFrZSBhIGxvZ28gZm9yIG15IGFwcCBzY2FpYXBwXCJcclxuKiAgICoqSW1wcm92ZWQgUHJvbXB0OioqIFwiQ3JlYXRlIGEgcHJvZmVzc2lvbmFsIGFuZCBtaW5pbWFsaXN0IHZlY3RvciBsb2dvIGZvciBhIG5ldyBhcHBsaWNhdGlvbiBjYWxsZWQgJ1NDQUlBUFAnLiBUaGUgZGVzaWduIHNob3VsZCBiZSBtb2Rlcm4sIGNsZWFuLCBhbmQgZWFzaWx5IHJlY29nbml6YWJsZS4gVXNlIGEgc29waGlzdGljYXRlZCBjb2xvciBwYWxldHRlLCBwZXJoYXBzIGluY29ycG9yYXRpbmcgc2hhZGVzIG9mIGJsdWUgYW5kIHB1cnBsZSB0byBjb252ZXkgdGVjaG5vbG9neSBhbmQgaW50ZWxsaWdlbmNlLiBUaGUgbG9nbyBzaG91bGQgYmUgc3VpdGFibGUgZm9yIHVzZSBvbiBhIHdlYnNpdGUsIG1vYmlsZSBhcHAgaWNvbiwgYW5kIG90aGVyIGJyYW5kaW5nIG1hdGVyaWFscy5cIlxyXG5cclxuKipFeGFtcGxlIDI6KipcclxuKiAgICoqT3JpZ2luYWwgUHJvbXB0OioqIFwiZXhwbGFpbiBob3cgYmxhY2sgaG9sZXMgd29ya1wiXHJcbiogICAqKkltcHJvdmVkIFByb21wdDoqKiBcIlByb3ZpZGUgYSBkZXRhaWxlZCBhbmQgY29tcHJlaGVuc2l2ZSBleHBsYW5hdGlvbiBvZiBibGFjayBob2xlcyBzdWl0YWJsZSBmb3IgYSBoaWdoIHNjaG9vbCBzdHVkZW50LiBDb3ZlciB0aGUgZm9sbG93aW5nIHRvcGljczogd2hhdCBibGFjayBob2xlcyBhcmUsIGhvdyB0aGV5IGFyZSBmb3JtZWQgZnJvbSBzdGFycywgdGhlIGNvbmNlcHQgb2YgYW4gZXZlbnQgaG9yaXpvbiBhbmQgc2luZ3VsYXJpdHksIGFuZCB0aGUgZWZmZWN0cyBvZiB0aGVpciBpbW1lbnNlIGdyYXZpdHkgb24gc3BhY2V0aW1lIGFuZCBuZWFyYnkgb2JqZWN0cy4gVXNlIGFuYWxvZ2llcyB3aGVyZSBwb3NzaWJsZSB0byBtYWtlIHRoZSBjb25jZXB0cyBlYXNpZXIgdG8gdW5kZXJzdGFuZC5cIlxyXG5cclxuKipPcmlnaW5hbCB1c2VyIHByb21wdCB0byBpbXByb3ZlOioqXHJcblwie3t7cHJvbXB0fX19XCJcclxuYCxcclxufSk7XHJcblxyXG5jb25zdCBpbXByb3ZlUHJvbXB0RmxvdyA9IGFpLmRlZmluZUZsb3coXHJcbiAge1xyXG4gICAgbmFtZTogJ2ltcHJvdmVQcm9tcHRGbG93JyxcclxuICAgIGlucHV0U2NoZW1hOiBJbXByb3ZlUHJvbXB0SW5wdXRTY2hlbWEsXHJcbiAgICBvdXRwdXRTY2hlbWE6IEltcHJvdmVQcm9tcHRPdXRwdXRTY2hlbWEsXHJcbiAgfSxcclxuICBhc3luYyBpbnB1dCA9PiB7XHJcbiAgICBjb25zdCB7b3V0cHV0fSA9IGF3YWl0IGltcHJvdmVQcm9tcHRHZW5raXQoaW5wdXQpO1xyXG4gICAgcmV0dXJuIG91dHB1dCE7XHJcbiAgfVxyXG4pOyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiMFNBd0JzQiJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ui/card.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "Card": (()=>Card),
    "CardContent": (()=>CardContent),
    "CardDescription": (()=>CardDescription),
    "CardFooter": (()=>CardFooter),
    "CardHeader": (()=>CardHeader),
    "CardTitle": (()=>CardTitle)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
const Card = /*#__PURE__*/ _s((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = _s(({ className, ...props }, ref)=>{
    _s();
    const cardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [coords, setCoords] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useImperativeHandle"])(ref, {
        "Card.useImperativeHandle": ()=>cardRef.current
    }["Card.useImperativeHandle"]);
    const handleMouseMove = (event)=>{
        if (cardRef.current) {
            const rect = cardRef.current.getBoundingClientRect();
            setCoords({
                x: event.clientX - rect.left,
                y: event.clientY - rect.top
            });
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: cardRef,
        onMouseMove: handleMouseMove,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("rounded-lg border bg-card text-card-foreground shadow-sm relative overflow-hidden backdrop-blur-sm group", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card-spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                style: {
                    '--x': `${coords.x}px`,
                    '--y': `${coords.y}px`
                }
            }, void 0, false, {
                fileName: "[project]/src/components/ui/card.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            props.children
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}, "e82YaGVCnAGvCrzDZlMd4lZR9+A=")), "e82YaGVCnAGvCrzDZlMd4lZR9+A=");
_c1 = Card;
Card.displayName = "Card";
const CardHeader = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c2 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col space-y-1.5 p-6", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 51,
        columnNumber: 3
    }, this));
_c3 = CardHeader;
CardHeader.displayName = "CardHeader";
const CardTitle = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c4 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-2xl font-semibold leading-none tracking-tight", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 63,
        columnNumber: 3
    }, this));
_c5 = CardTitle;
CardTitle.displayName = "CardTitle";
const CardDescription = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c6 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-sm text-muted-foreground", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 78,
        columnNumber: 3
    }, this));
_c7 = CardDescription;
CardDescription.displayName = "CardDescription";
const CardContent = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c8 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("p-6 pt-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 90,
        columnNumber: 3
    }, this));
_c9 = CardContent;
CardContent.displayName = "CardContent";
const CardFooter = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c10 = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-center p-6 pt-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 98,
        columnNumber: 3
    }, this));
_c11 = CardFooter;
CardFooter.displayName = "CardFooter";
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11;
__turbopack_context__.k.register(_c, "Card$React.forwardRef");
__turbopack_context__.k.register(_c1, "Card");
__turbopack_context__.k.register(_c2, "CardHeader$React.forwardRef");
__turbopack_context__.k.register(_c3, "CardHeader");
__turbopack_context__.k.register(_c4, "CardTitle$React.forwardRef");
__turbopack_context__.k.register(_c5, "CardTitle");
__turbopack_context__.k.register(_c6, "CardDescription$React.forwardRef");
__turbopack_context__.k.register(_c7, "CardDescription");
__turbopack_context__.k.register(_c8, "CardContent$React.forwardRef");
__turbopack_context__.k.register(_c9, "CardContent");
__turbopack_context__.k.register(_c10, "CardFooter$React.forwardRef");
__turbopack_context__.k.register(_c11, "CardFooter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/hooks/use-chatbot-store.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "useChatbotStore": (()=>useChatbotStore)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/index.mjs [app-client] (ecmascript) <locals>");
;
const useChatbotStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["create"])((set)=>({
        isOpen: false,
        openChat: ()=>set({
                isOpen: true
            }),
        closeChat: ()=>set({
                isOpen: false
            }),
        toggleChat: ()=>set((state)=>({
                    isOpen: !state.isOpen
                })),
        setOpen: (isOpen)=>set({
                isOpen
            })
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ai-chatbot-trigger.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "AiChatbotTrigger": (()=>AiChatbotTrigger)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bot.js [app-client] (ecmascript) <export default as Bot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$chatbot$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-chatbot-store.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function AiChatbotTrigger() {
    _s();
    const { openChat } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$chatbot$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useChatbotStore"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
        onClick: openChat,
        className: "fixed bottom-4 right-4 sm:bottom-6 sm:right-6 rounded-full h-12 sm:h-14 shadow-lg bg-primary hover:bg-primary/90 px-4 gap-1 z-[101]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__["Bot"], {
                className: "h-6 w-6 sm:h-7 sm:w-7 text-primary-foreground"
            }, void 0, false, {
                fileName: "[project]/src/components/ai-chatbot-trigger.tsx",
                lineNumber: 14,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-base sm:text-lg font-semibold text-primary-foreground hidden sm:inline",
                children: "AI Assistant"
            }, void 0, false, {
                fileName: "[project]/src/components/ai-chatbot-trigger.tsx",
                lineNumber: 15,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-base sm:text-lg font-semibold text-primary-foreground sm:hidden",
                children: "AI"
            }, void 0, false, {
                fileName: "[project]/src/components/ai-chatbot-trigger.tsx",
                lineNumber: 16,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: "Open AI Chatbot"
            }, void 0, false, {
                fileName: "[project]/src/components/ai-chatbot-trigger.tsx",
                lineNumber: 17,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ai-chatbot-trigger.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_s(AiChatbotTrigger, "jv5uyqTlNjVCUIQB3ciZEhopwSk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$chatbot$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useChatbotStore"]
    ];
});
_c = AiChatbotTrigger;
var _c;
__turbopack_context__.k.register(_c, "AiChatbotTrigger");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ai-chatbot.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>AiChatbot)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bot.js [app-client] (ecmascript) <export default as Bot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader.js [app-client] (ecmascript) <export default as Loader>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/send.js [app-client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/download.js [app-client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.js [app-client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$video$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileVideo$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-video.js [app-client] (ecmascript) <export default as FileVideo>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__File$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file.js [app-client] (ecmascript) <export default as File>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pencil.js [app-client] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/copy.js [app-client] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-client] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-x.js [app-client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [app-client] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/thumbs-up.js [app-client] (ecmascript) <export default as ThumbsUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/thumbs-down.js [app-client] (ecmascript) <export default as ThumbsDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/volume-2.js [app-client] (ecmascript) <export default as Volume2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$maximize$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Maximize$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/maximize.js [app-client] (ecmascript) <export default as Maximize>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wand$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wand$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wand.js [app-client] (ecmascript) <export default as Wand>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$paperclip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Paperclip$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/paperclip.js [app-client] (ecmascript) <export default as Paperclip>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Square$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/square.js [app-client] (ecmascript) <export default as Square>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-square.js [app-client] (ecmascript) <export default as MessageSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/history.js [app-client] (ecmascript) <export default as History>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-user.js [app-client] (ecmascript) <export default as UserCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$in$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogIn$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-in.js [app-client] (ecmascript) <export default as LogIn>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircleIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-x.js [app-client] (ecmascript) <export default as XCircleIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/sheet.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/dialog.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/textarea.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/scroll-area.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/avatar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-toast.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$64e14b__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:64e14b [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$477b9b__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:477b9b [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$bb72c9__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:bb72c9 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$chatbot$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-chatbot-store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$auth$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-auth-store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ai$2d$chatbot$2d$trigger$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ai-chatbot-trigger.tsx [app-client] (ecmascript)");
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
;
;
;
;
;
;
;
;
;
;
;
const MAX_HISTORY_MESSAGES = 10;
const TEXTAREA_MAX_HEIGHT = 192; // Corresponds to max-h-48 in Tailwind
function AiChatbot() {
    _s();
    const { isOpen, setOpen } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$chatbot$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useChatbotStore"])();
    const { isLoggedIn, username, logout: authLogout } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$auth$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"])();
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [input, setInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isImproving, setIsImproving] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [editingIndex, setEditingIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [editingText, setEditingText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [isCanvasOpen, setIsCanvasOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [canvasContent, setCanvasContent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [audioPlayer, setAudioPlayer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [playingMessageIndex, setPlayingMessageIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [attachedFile, setAttachedFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filePreview, setFilePreview] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isDragging, setIsDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isMenuOpen, setIsMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const abortControllerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"])();
    const scrollViewportRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const textareaRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AiChatbot.useEffect": ()=>{
            if (scrollViewportRef.current) {
                setTimeout({
                    "AiChatbot.useEffect": ()=>{
                        scrollViewportRef.current.scrollTo({
                            top: scrollViewportRef.current.scrollHeight,
                            behavior: 'smooth'
                        });
                    }
                }["AiChatbot.useEffect"], 100);
            }
        }
    }["AiChatbot.useEffect"], [
        messages
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AiChatbot.useEffect": ()=>{
            if (textareaRef.current) {
                const textarea = textareaRef.current;
                textarea.style.height = 'auto'; // Reset height to recalculate
                const scrollHeight = textarea.scrollHeight;
                if (scrollHeight > TEXTAREA_MAX_HEIGHT) {
                    textarea.style.height = `${TEXTAREA_MAX_HEIGHT}px`;
                    textarea.style.overflowY = 'auto';
                } else {
                    textarea.style.height = `${scrollHeight}px`;
                    textarea.style.overflowY = 'hidden';
                }
            }
        }
    }["AiChatbot.useEffect"], [
        input
    ]);
    const stopAudio = ()=>{
        if (audioPlayer) {
            audioPlayer.pause();
            audioPlayer.currentTime = 0;
            setAudioPlayer(null);
            setPlayingMessageIndex(null);
        }
    };
    const handleOpenChange = (open)=>{
        setOpen(open);
        if (!open) {
            stopAudio();
            setIsMenuOpen(false);
        }
    };
    const callAiAssistant = async (query, history, fileDataUri)=>{
        stopAudio();
        setIsLoading(true);
        abortControllerRef.current = new AbortController();
        const signal = abortControllerRef.current.signal;
        try {
            const assistantResponse = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$64e14b__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["aiChatbotAssistant"])({
                query,
                history,
                fileDataUri,
                signal
            });
            if (signal.aborted) {
                console.log("Request was aborted by the user.");
                setMessages((prev)=>prev.slice(0, -1)); // Remove the user message
                return;
            }
            const assistantMessage = {
                role: "assistant",
                content: assistantResponse.answer,
                responseType: assistantResponse.responseType
            };
            setMessages((prev)=>[
                    ...prev,
                    assistantMessage
                ]);
        } catch (error) {
            if (error.name === 'AbortError') {
                console.log("Fetch aborted by user.");
                setMessages((prev)=>prev.slice(0, -1));
            } else {
                console.error("AI Assistant Error:", error);
                toast({
                    variant: "destructive",
                    title: "Uh oh! Something went wrong.",
                    description: "There was a problem with the AI assistant. Please try again later."
                });
                setMessages((prev)=>prev.slice(0, -1)); // Remove the user message on failure
            }
        } finally{
            setIsLoading(false);
            abortControllerRef.current = null;
        }
    };
    const handleCancelGeneration = ()=>{
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
            abortControllerRef.current = null;
            setIsLoading(false);
            toast({
                description: "Generation stopped."
            });
        }
    };
    const handleInputChange = (e)=>{
        setInput(e.target.value);
    };
    const fileToDataUri = (file)=>{
        return new Promise((resolve, reject)=>{
            const reader = new FileReader();
            reader.onload = ()=>resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    };
    const submitMessage = async (messageContent, file)=>{
        const formattedContent = messageContent.trim();
        if (!formattedContent && !file) return;
        let fileDataUri = undefined;
        if (file) {
            try {
                fileDataUri = await fileToDataUri(file);
            } catch (error) {
                console.error("Error converting file to data URI:", error);
                toast({
                    variant: "destructive",
                    title: "File Error",
                    description: "Could not read the attached file. Please try again."
                });
                return;
            }
        }
        const userMessage = {
            role: "user",
            content: formattedContent,
            fileDataUri,
            fileName: file?.name,
            fileSize: file?.size
        };
        const conversationHistory = messages.slice(-MAX_HISTORY_MESSAGES).map(({ role, content, fileDataUri })=>({
                role,
                content,
                fileDataUri
            }));
        setMessages((prev)=>[
                ...prev,
                userMessage
            ]);
        await callAiAssistant(formattedContent, conversationHistory, fileDataUri);
    };
    const handleFormSubmit = async (e)=>{
        e.preventDefault();
        await submitMessage(input, attachedFile);
        setInput("");
        setAttachedFile(null);
        setFilePreview(null);
    };
    const handleKeyDown = async (e)=>{
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            await submitMessage(input, attachedFile);
            setInput("");
            setAttachedFile(null);
            setFilePreview(null);
        }
    };
    const handleEdit = (index)=>{
        setEditingIndex(index);
        setEditingText(messages[index].content);
    };
    const handleCancelEdit = ()=>{
        setEditingIndex(null);
        setEditingText("");
    };
    const handleSaveEdit = async ()=>{
        if (editingIndex === null) return;
        const formattedText = editingText.trim();
        if (!formattedText) return;
        const updatedMessages = [
            ...messages
        ];
        updatedMessages[editingIndex].content = formattedText;
        const messagesToProcess = updatedMessages.slice(0, editingIndex + 1);
        setMessages(messagesToProcess);
        setEditingIndex(null);
        setEditingText("");
        const conversationHistory = messagesToProcess.slice(0, -1).slice(-MAX_HISTORY_MESSAGES).map(({ role, content, fileDataUri })=>({
                role,
                content,
                fileDataUri
            }));
        const lastMessage = messagesToProcess[messagesToProcess.length - 1];
        await callAiAssistant(lastMessage.content, conversationHistory, lastMessage.fileDataUri);
    };
    const handleRegenerate = async (index)=>{
        // Find the last user message before this AI response
        let lastUserMessageIndex = -1;
        for(let i = index - 1; i >= 0; i--){
            if (messages[i].role === 'user') {
                lastUserMessageIndex = i;
                break;
            }
        }
        if (lastUserMessageIndex === -1) {
            toast({
                variant: "destructive",
                description: "Could not find a user prompt to regenerate."
            });
            return;
        }
        const lastUserMessage = messages[lastUserMessageIndex];
        const history = messages.slice(0, lastUserMessageIndex).slice(-MAX_HISTORY_MESSAGES).map(({ role, content, fileDataUri })=>({
                role,
                content,
                fileDataUri
            }));
        // Remove the old AI response and start loading
        setMessages((prev)=>prev.slice(0, index));
        await callAiAssistant(lastUserMessage.content, history, lastUserMessage.fileDataUri);
    };
    const handleImproveAndResubmit = async (index)=>{
        const originalMessage = messages[index];
        const originalPrompt = originalMessage.content;
        setIsLoading(true);
        let improvedPromptText = originalPrompt;
        try {
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$bb72c9__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["improvePrompt"])({
                prompt: originalPrompt
            });
            improvedPromptText = response.improvedPrompt;
        } catch (error) {
            console.error("Improve Prompt Error:", error);
            toast({
                variant: "destructive",
                title: "Could not improve prompt.",
                description: "There was an issue with the prompt improvement service. Resubmitting original prompt."
            });
        }
        const updatedMessages = [
            ...messages
        ];
        updatedMessages[index].content = improvedPromptText;
        const messagesToProcess = updatedMessages.slice(0, index + 1);
        setMessages(messagesToProcess);
        const conversationHistory = messagesToProcess.slice(0, -1).slice(-MAX_HISTORY_MESSAGES).map(({ role, content, fileDataUri })=>({
                role,
                content,
                fileDataUri
            }));
        const lastMessage = messagesToProcess[messagesToProcess.length - 1];
        await callAiAssistant(lastMessage.content, conversationHistory, lastMessage.fileDataUri);
    };
    const handleCopy = (text)=>{
        navigator.clipboard.writeText(text);
        toast({
            description: "Copied to clipboard!"
        });
    };
    const handleFeedback = (feedback)=>{
        toast({
            description: `Thank you for your ${feedback} feedback!`
        });
    };
    const handleEditInCanvas = (content)=>{
        setCanvasContent(content);
        setIsCanvasOpen(true);
    };
    const handleReadAloud = async (text, index)=>{
        if (playingMessageIndex === index) {
            stopAudio();
            return;
        }
        stopAudio(); // Stop any currently playing audio
        setPlayingMessageIndex(index);
        try {
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$477b9b__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["textToSpeech"])({
                text
            });
            const audio = new Audio(response.audioDataUri);
            setAudioPlayer(audio);
            audio.play();
            audio.onended = ()=>{
                setPlayingMessageIndex(null);
                setAudioPlayer(null);
            };
        } catch (error) {
            console.error("TTS Error:", error);
            toast({
                variant: "destructive",
                title: "Could not read aloud.",
                description: "The text-to-speech service failed."
            });
            setPlayingMessageIndex(null);
        }
    };
    const handleImprovePrompt = async ()=>{
        if (!input.trim() || isImproving) return;
        setIsImproving(true);
        try {
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$bb72c9__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["improvePrompt"])({
                prompt: input
            });
            setInput(response.improvedPrompt);
        } catch (error) {
            console.error("Improve Prompt Error:", error);
            toast({
                variant: "destructive",
                title: "Could not improve prompt.",
                description: "There was an issue with the prompt improvement service."
            });
        } finally{
            setIsImproving(false);
        }
    };
    const isDataUri = (content)=>content.startsWith('data:');
    const formatResponse = (content)=>{
        const parts = content.split(/(\*\*.*?\*\*)/g);
        return parts.map((part)=>{
            if (part.startsWith('**') && part.endsWith('**')) {
                return `<strong>${part.slice(2, -2)}</strong>`;
            }
            return part;
        }).join('').split('\n\n').map((p)=>`<p>${p}</p>`).join('');
    };
    const handleFileSelect = (file)=>{
        if (!file) return;
        setAttachedFile(file);
        if (file.type.startsWith("image/")) {
            const reader = new FileReader();
            reader.onload = (e)=>setFilePreview(e.target?.result);
            reader.readAsDataURL(file);
        } else {
            setFilePreview(null); // No preview for non-image files
        }
    };
    const handleDragOver = (e)=>{
        e.preventDefault();
        setIsDragging(true);
    };
    const handleDragLeave = (e)=>{
        e.preventDefault();
        setIsDragging(false);
    };
    const handleDrop = (e)=>{
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFileSelect(e.dataTransfer.files[0]);
            e.dataTransfer.clearData();
        }
    };
    const handlePaste = (e)=>{
        if (e.clipboardData.files && e.clipboardData.files.length > 0) {
            e.preventDefault();
            handleFileSelect(e.clipboardData.files[0]);
        }
    };
    const removeAttachment = ()=>{
        setAttachedFile(null);
        setFilePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };
    const formatFileSize = (bytes)=>{
        if (bytes === undefined) return '';
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = [
            'Bytes',
            'KB',
            'MB',
            'GB',
            'TB'
        ];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };
    const ResponseTypeIcon = ({ type })=>{
        switch(type){
            case 'solution':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                    className: "h-4 w-4 text-green-500"
                }, void 0, false, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 454,
                    columnNumber: 16
                }, this);
            case 'problem':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                    className: "h-4 w-4 text-red-500"
                }, void 0, false, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 456,
                    columnNumber: 16
                }, this);
            case 'info':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                    className: "h-4 w-4 text-blue-500"
                }, void 0, false, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 458,
                    columnNumber: 16
                }, this);
            default:
                return null;
        }
    };
    const renderContent = (message)=>{
        if (isDataUri(message.content)) {
            const mimeType = message.content.substring(message.content.indexOf(':') + 1, message.content.indexOf(';'));
            if (mimeType.startsWith('image/')) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    src: message.content,
                    alt: "Generated or downloaded image",
                    width: 256,
                    height: 256,
                    className: "rounded-md"
                }, void 0, false, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 469,
                    columnNumber: 20
                }, this);
            }
            if (mimeType.startsWith('video/')) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                    src: message.content,
                    controls: true,
                    className: "rounded-md max-w-full"
                }, void 0, false, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 473,
                    columnNumber: 20
                }, this);
            }
            let fileDetails = null;
            if (mimeType === 'application/pdf') {
                fileDetails = {
                    type: "PDF Document",
                    extension: "pdf",
                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                        className: "h-8 w-8 text-primary"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ai-chatbot.tsx",
                        lineNumber: 479,
                        columnNumber: 75
                    }, this)
                };
            } else if (mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
                fileDetails = {
                    type: "Word Document",
                    extension: "docx",
                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                        className: "h-8 w-8 text-primary"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ai-chatbot.tsx",
                        lineNumber: 481,
                        columnNumber: 77
                    }, this)
                };
            } else if (mimeType === 'application/vnd.openxmlformats-officedocument.presentationml.presentation') {
                fileDetails = {
                    type: "PowerPoint Presentation",
                    extension: "pptx",
                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$video$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileVideo$3e$__["FileVideo"], {
                        className: "h-8 w-8 text-primary"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ai-chatbot.tsx",
                        lineNumber: 483,
                        columnNumber: 87
                    }, this)
                };
            }
            if (!fileDetails) {
                const extension = mimeType.split('/')[1] || 'bin';
                fileDetails = {
                    type: 'Downloaded File',
                    extension,
                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__File$3e$__["File"], {
                        className: "h-8 w-8 text-primary"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ai-chatbot.tsx",
                        lineNumber: 488,
                        columnNumber: 71
                    }, this)
                };
            }
            const fileName = `download-${Date.now()}.${fileDetails.extension}`;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                className: "bg-background/70 border-primary/50",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                        className: "flex flex-row items-center gap-4 space-y-0 p-4",
                        children: [
                            fileDetails.icon,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                        className: "text-base",
                                        children: "File Ready"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                        lineNumber: 497,
                                        columnNumber: 23
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted-foreground",
                                        children: [
                                            "Your ",
                                            fileDetails.type,
                                            " is ready to download."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                        lineNumber: 498,
                                        columnNumber: 23
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                lineNumber: 496,
                                columnNumber: 19
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ai-chatbot.tsx",
                        lineNumber: 494,
                        columnNumber: 15
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                        className: "p-4 pt-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            asChild: true,
                            className: "w-full",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: message.content,
                                download: fileName,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                        className: "mr-2 h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                        lineNumber: 507,
                                        columnNumber: 27
                                    }, this),
                                    "Download .",
                                    fileDetails.extension
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                lineNumber: 503,
                                columnNumber: 23
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ai-chatbot.tsx",
                            lineNumber: 502,
                            columnNumber: 19
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ai-chatbot.tsx",
                        lineNumber: 501,
                        columnNumber: 15
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ai-chatbot.tsx",
                lineNumber: 493,
                columnNumber: 13
            }, this);
        }
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start gap-2",
            children: [
                message.responseType && message.responseType !== 'default' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-1",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ResponseTypeIcon, {
                        type: message.responseType
                    }, void 0, false, {
                        fileName: "[project]/src/components/ai-chatbot.tsx",
                        lineNumber: 520,
                        columnNumber: 19
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 519,
                    columnNumber: 15
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "prose prose-sm prose-invert max-w-none prose-p:my-2",
                    dangerouslySetInnerHTML: {
                        __html: formatResponse(message.content)
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 523,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ai-chatbot.tsx",
            lineNumber: 517,
            columnNumber: 7
        }, this);
    };
    const UserMessageContent = ({ message })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col gap-2",
            children: [
                message.fileDataUri && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2 p-2 rounded-md bg-primary/20",
                    children: [
                        message.fileDataUri.startsWith('data:image/') ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: message.fileDataUri,
                            alt: message.fileName || 'Uploaded image',
                            width: 40,
                            height: 40,
                            className: "rounded-md object-cover"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ai-chatbot.tsx",
                            lineNumber: 533,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex h-10 w-10 items-center justify-center rounded-md bg-primary/10",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                className: "h-6 w-6"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                lineNumber: 536,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ai-chatbot.tsx",
                            lineNumber: 535,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 text-sm",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-medium truncate",
                                    children: message.fileName
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                    lineNumber: 540,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-primary-foreground/80",
                                    children: formatFileSize(message.fileSize)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                    lineNumber: 541,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ai-chatbot.tsx",
                            lineNumber: 539,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 531,
                    columnNumber: 11
                }, this),
                message.content && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "leading-relaxed break-words whitespace-pre-wrap",
                    children: message.content
                }, void 0, false, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 545,
                    columnNumber: 29
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ai-chatbot.tsx",
            lineNumber: 529,
            columnNumber: 5
        }, this);
    const handleNewChat = ()=>{
        stopAudio();
        setMessages([]);
        setInput("");
        setAttachedFile(null);
        setFilePreview(null);
        setIsLoading(false);
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
        setIsMenuOpen(false);
    };
    const handleLogout = ()=>{
        authLogout();
        toast({
            description: "You have been logged out."
        });
        setIsMenuOpen(false);
    };
    const WelcomeScreen = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center justify-center h-full text-center p-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-center h-16 w-16 bg-primary/10 rounded-full mb-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                        className: "h-8 w-8 text-primary"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ai-chatbot.tsx",
                        lineNumber: 571,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 570,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-2xl font-semibold mb-2",
                    children: "How can I help you today?"
                }, void 0, false, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 573,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-muted-foreground mb-6",
                    children: "Ask me anything, or try one of these suggestions."
                }, void 0, false, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 574,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 gap-3 w-full max-w-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline",
                            className: "h-auto text-left flex flex-col items-start p-3",
                            onClick: ()=>submitMessage("Explain the attendance module", null),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-semibold text-sm",
                                    children: "Explain a feature"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                    lineNumber: 577,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-muted-foreground",
                                    children: '"Tell me about attendance"'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                    lineNumber: 578,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ai-chatbot.tsx",
                            lineNumber: 576,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline",
                            className: "h-auto text-left flex flex-col items-start p-3",
                            onClick: ()=>submitMessage("Create an image of a futuristic school", null),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-semibold text-sm",
                                    children: "Generate an image"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                    lineNumber: 581,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-muted-foreground",
                                    children: '"Draw a futuristic school"'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                    lineNumber: 582,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ai-chatbot.tsx",
                            lineNumber: 580,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline",
                            className: "h-auto text-left flex flex-col items-start p-3",
                            onClick: ()=>submitMessage("How do I add a new user?", null),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-semibold text-sm",
                                    children: "Help with a task"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                    lineNumber: 585,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-muted-foreground",
                                    children: '"How to add a new user?"'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                    lineNumber: 586,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ai-chatbot.tsx",
                            lineNumber: 584,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "outline",
                            className: "h-auto text-left flex flex-col items-start p-3",
                            onClick: ()=>submitMessage("Who created SCAIAPP?", null),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-semibold text-sm",
                                    children: "Ask about SCAIAPP"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                    lineNumber: 589,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-muted-foreground",
                                    children: '"Who are the creators?"'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                    lineNumber: 590,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ai-chatbot.tsx",
                            lineNumber: 588,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 575,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ai-chatbot.tsx",
            lineNumber: 569,
            columnNumber: 5
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            !isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ai$2d$chatbot$2d$trigger$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AiChatbotTrigger"], {}, void 0, false, {
                fileName: "[project]/src/components/ai-chatbot.tsx",
                lineNumber: 598,
                columnNumber: 19
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sheet"], {
                open: isOpen,
                onOpenChange: handleOpenChange,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SheetContent"], {
                    className: "flex flex-col w-full sm:max-w-lg bg-card p-0 z-[101] overflow-hidden",
                    side: "right",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative h-full w-full",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("absolute top-0 left-0 h-full w-full max-w-[80%] bg-background/95 backdrop-blur-sm z-30 transform transition-transform duration-300 ease-in-out", isMenuOpen ? "translate-x-0" : "-translate-x-full"),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex h-full flex-col p-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-between p-2 mb-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "text-lg font-semibold",
                                                    children: "Menu"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                    lineNumber: 611,
                                                    columnNumber: 29
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    variant: "ghost",
                                                    size: "icon",
                                                    onClick: ()=>setIsMenuOpen(false),
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                        className: "h-5 w-5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                        lineNumber: 613,
                                                        columnNumber: 33
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                    lineNumber: 612,
                                                    columnNumber: 29
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                            lineNumber: 610,
                                            columnNumber: 25
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col gap-2 flex-grow",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    variant: "ghost",
                                                    className: "w-full justify-start gap-2",
                                                    onClick: handleNewChat,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"], {
                                                            className: "h-4 w-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 618,
                                                            columnNumber: 33
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "New Chat"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 619,
                                                            columnNumber: 33
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                    lineNumber: 617,
                                                    columnNumber: 30
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    variant: "ghost",
                                                    className: "w-full justify-start gap-2",
                                                    disabled: true,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                            className: "h-4 w-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 622,
                                                            columnNumber: 33
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "Search Chats"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 623,
                                                            columnNumber: 33
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                    lineNumber: 621,
                                                    columnNumber: 30
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "px-2 py-1 text-sm text-muted-foreground mt-4",
                                                    children: "Chat History"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                    lineNumber: 625,
                                                    columnNumber: 30
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    variant: "ghost",
                                                    className: "w-full justify-start gap-2",
                                                    disabled: true,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__["History"], {
                                                            className: "h-4 w-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 627,
                                                            columnNumber: 33
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "truncate",
                                                            children: "ESP-WROOM-32D connection"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 628,
                                                            columnNumber: 33
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                    lineNumber: 626,
                                                    columnNumber: 29
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    variant: "ghost",
                                                    className: "w-full justify-start gap-2",
                                                    disabled: true,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__["History"], {
                                                            className: "h-4 w-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 631,
                                                            columnNumber: 34
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "truncate",
                                                            children: "Login system features"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 632,
                                                            columnNumber: 33
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                    lineNumber: 630,
                                                    columnNumber: 30
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                            lineNumber: 616,
                                            columnNumber: 25
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col gap-2 border-t pt-4",
                                            children: isLoggedIn ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-3 px-2 py-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                                                                className: "h-8 w-8",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AvatarFallback"], {
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserCircle$3e$__["UserCircle"], {
                                                                        className: "h-5 w-5"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                        lineNumber: 640,
                                                                        columnNumber: 61
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                    lineNumber: 640,
                                                                    columnNumber: 45
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                lineNumber: 639,
                                                                columnNumber: 41
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-medium",
                                                                children: username
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                lineNumber: 642,
                                                                columnNumber: 41
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                        lineNumber: 638,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        variant: "ghost",
                                                        className: "w-full justify-start gap-2",
                                                        onClick: handleLogout,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$in$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogIn$3e$__["LogIn"], {
                                                                className: "h-4 w-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                lineNumber: 645,
                                                                columnNumber: 41
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Log Out"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                lineNumber: 646,
                                                                columnNumber: 41
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                        lineNumber: 644,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                variant: "ghost",
                                                className: "w-full justify-start gap-2",
                                                disabled: true,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$in$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogIn$3e$__["LogIn"], {
                                                        className: "h-4 w-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                        lineNumber: 651,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "Login to see history"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                        lineNumber: 652,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                lineNumber: 650,
                                                columnNumber: 33
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                            lineNumber: 635,
                                            columnNumber: 25
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                    lineNumber: 609,
                                    columnNumber: 20
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                lineNumber: 603,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col h-full",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SheetHeader"], {
                                        className: "p-2 border-b",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    variant: "ghost",
                                                    size: "icon",
                                                    onClick: ()=>setIsMenuOpen(true),
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                                        className: "h-5 w-5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                        lineNumber: 663,
                                                        columnNumber: 33
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                    lineNumber: 662,
                                                    columnNumber: 29
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$sheet$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SheetTitle"], {
                                                    className: "flex items-center gap-2 text-center text-lg",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                            className: "h-5 w-5 text-primary"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 667,
                                                            columnNumber: 33
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "AI Assistant"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 668,
                                                            columnNumber: 33
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                    lineNumber: 666,
                                                    columnNumber: 29
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-10"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                    lineNumber: 671,
                                                    columnNumber: 29
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                            lineNumber: 661,
                                            columnNumber: 25
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                        lineNumber: 660,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollArea"], {
                                        className: "flex-grow my-0",
                                        viewportRef: scrollViewportRef,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-4 pt-4 pb-4 px-4 h-full",
                                            children: [
                                                messages.length === 0 && !isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WelcomeScreen, {}, void 0, false, {
                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                    lineNumber: 677,
                                                    columnNumber: 29
                                                }, this) : messages.map((message, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: `group/message flex items-start gap-3 text-sm w-full ${message.role === "user" ? "justify-end" : "justify-start"}`,
                                                        children: [
                                                            message.role === "assistant" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                                                                className: "h-8 w-8 border",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AvatarFallback"], {
                                                                    className: "bg-primary text-primary-foreground",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__["Bot"], {
                                                                        className: "h-5 w-5"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                        lineNumber: 688,
                                                                        columnNumber: 96
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                    lineNumber: 688,
                                                                    columnNumber: 33
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                lineNumber: 687,
                                                                columnNumber: 33
                                                            }, this),
                                                            editingIndex === index ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "w-full space-y-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Textarea"], {
                                                                        value: editingText,
                                                                        onChange: (e)=>setEditingText(e.target.value),
                                                                        className: "w-full",
                                                                        rows: Math.max(2, editingText.split('\n').length)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                        lineNumber: 694,
                                                                        columnNumber: 33
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-end gap-2",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                variant: "ghost",
                                                                                size: "icon",
                                                                                onClick: handleCancelEdit,
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                                    className: "h-4 w-4"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                    lineNumber: 702,
                                                                                    columnNumber: 37
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                lineNumber: 701,
                                                                                columnNumber: 37
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                variant: "ghost",
                                                                                size: "icon",
                                                                                onClick: handleSaveEdit,
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                                    className: "h-4 w-4"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                    lineNumber: 705,
                                                                                    columnNumber: 37
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                lineNumber: 704,
                                                                                columnNumber: 37
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                        lineNumber: 700,
                                                                        columnNumber: 33
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                lineNumber: 693,
                                                                columnNumber: 33
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: `flex flex-col gap-2 w-full ${message.role === 'user' ? 'items-end' : 'items-start'}`,
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: `rounded-lg px-3 py-2 max-w-[85%] break-words ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`,
                                                                            children: message.role === 'assistant' ? renderContent(message) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(UserMessageContent, {
                                                                                message: message
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                lineNumber: 723,
                                                                                columnNumber: 98
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                            lineNumber: 716,
                                                                            columnNumber: 37
                                                                        }, this),
                                                                        !isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "hidden items-center gap-1 transition-opacity group-hover/message:flex",
                                                                            children: message.role === 'user' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        variant: "ghost",
                                                                                        size: "icon",
                                                                                        className: "h-7 w-7",
                                                                                        onClick: ()=>handleCopy(message.content),
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                                                                            className: "h-4 w-4"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                            lineNumber: 730,
                                                                                            columnNumber: 49
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                        lineNumber: 729,
                                                                                        columnNumber: 45
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        variant: "ghost",
                                                                                        size: "icon",
                                                                                        className: "h-7 w-7",
                                                                                        onClick: ()=>handleEdit(index),
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"], {
                                                                                            className: "h-4 w-4"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                            lineNumber: 733,
                                                                                            columnNumber: 49
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                        lineNumber: 732,
                                                                                        columnNumber: 45
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        variant: "ghost",
                                                                                        size: "icon",
                                                                                        className: "h-7 w-7",
                                                                                        onClick: ()=>handleImproveAndResubmit(index),
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wand$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wand$3e$__["Wand"], {
                                                                                            className: "h-4 w-4"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                            lineNumber: 736,
                                                                                            columnNumber: 49
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                        lineNumber: 735,
                                                                                        columnNumber: 45
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        variant: "ghost",
                                                                                        size: "icon",
                                                                                        className: "h-7 w-7",
                                                                                        onClick: ()=>handleCopy(message.content),
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                                                                            className: "h-4 w-4"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                            lineNumber: 742,
                                                                                            columnNumber: 49
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                        lineNumber: 741,
                                                                                        columnNumber: 45
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        variant: "ghost",
                                                                                        size: "icon",
                                                                                        className: "h-7 w-7",
                                                                                        onClick: ()=>handleRegenerate(index),
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                                                            className: "h-4 w-4"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                            lineNumber: 745,
                                                                                            columnNumber: 49
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                        lineNumber: 744,
                                                                                        columnNumber: 45
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        variant: "ghost",
                                                                                        size: "icon",
                                                                                        className: "h-7 w-7",
                                                                                        onClick: ()=>handleFeedback('good'),
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsUp$3e$__["ThumbsUp"], {
                                                                                            className: "h-4 w-4"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                            lineNumber: 748,
                                                                                            columnNumber: 49
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                        lineNumber: 747,
                                                                                        columnNumber: 45
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        variant: "ghost",
                                                                                        size: "icon",
                                                                                        className: "h-7 w-7",
                                                                                        onClick: ()=>handleFeedback('bad'),
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsDown$3e$__["ThumbsDown"], {
                                                                                            className: "h-4 w-4"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                            lineNumber: 751,
                                                                                            columnNumber: 49
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                        lineNumber: 750,
                                                                                        columnNumber: 45
                                                                                    }, this),
                                                                                    !isDataUri(message.content) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        variant: "ghost",
                                                                                        size: "icon",
                                                                                        className: "h-7 w-7",
                                                                                        onClick: ()=>handleReadAloud(message.content, index),
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                                                                            className: `h-4 w-4 ${playingMessageIndex === index ? 'text-primary' : ''}`
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                            lineNumber: 755,
                                                                                            columnNumber: 49
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                        lineNumber: 754,
                                                                                        columnNumber: 49
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                        variant: "ghost",
                                                                                        size: "icon",
                                                                                        className: "h-7 w-7",
                                                                                        onClick: ()=>handleEditInCanvas(message.content),
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$maximize$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Maximize$3e$__["Maximize"], {
                                                                                            className: "h-4 w-4"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                            lineNumber: 759,
                                                                                            columnNumber: 49
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                                        lineNumber: 758,
                                                                                        columnNumber: 45
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                            lineNumber: 726,
                                                                            columnNumber: 41
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                    lineNumber: 711,
                                                                    columnNumber: 33
                                                                }, this)
                                                            }, void 0, false),
                                                            message.role === "user" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                                                                className: "h-8 w-8 border",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AvatarFallback"], {
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                                        className: "h-5 w-5"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                        lineNumber: 772,
                                                                        columnNumber: 53
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                    lineNumber: 772,
                                                                    columnNumber: 37
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                lineNumber: 771,
                                                                columnNumber: 33
                                                            }, this)
                                                        ]
                                                    }, index, true, {
                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                        lineNumber: 680,
                                                        columnNumber: 29
                                                    }, this)),
                                                isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-start gap-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Avatar"], {
                                                            className: "h-8 w-8 border",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$avatar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AvatarFallback"], {
                                                                className: "bg-primary text-primary-foreground",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__["Bot"], {
                                                                    className: "h-5 w-5"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                    lineNumber: 780,
                                                                    columnNumber: 96
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                lineNumber: 780,
                                                                columnNumber: 33
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 779,
                                                            columnNumber: 33
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "rounded-lg px-3 py-2 bg-muted flex items-center gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader$3e$__["Loader"], {
                                                                    className: "h-4 w-4 animate-spin"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                    lineNumber: 783,
                                                                    columnNumber: 33
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-sm text-muted-foreground",
                                                                    children: "Thinking..."
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                    lineNumber: 784,
                                                                    columnNumber: 33
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 782,
                                                            columnNumber: 33
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                    lineNumber: 778,
                                                    columnNumber: 29
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                            lineNumber: 675,
                                            columnNumber: 26
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                        lineNumber: 674,
                                        columnNumber: 21
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-2 bg-card border-t",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("w-full", isDragging && 'outline-dashed outline-2 outline-offset-2 outline-primary rounded-md'),
                                            onDragOver: handleDragOver,
                                            onDragLeave: handleDragLeave,
                                            onDrop: handleDrop,
                                            children: [
                                                attachedFile && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "relative flex items-center gap-3 p-2 mb-2 rounded-md bg-muted border border-border",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex-shrink-0",
                                                            children: filePreview ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                src: filePreview,
                                                                alt: "File preview",
                                                                width: 40,
                                                                height: 40,
                                                                className: "rounded-md object-cover"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                lineNumber: 801,
                                                                columnNumber: 37
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex h-10 w-10 items-center justify-center rounded-md bg-background",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                                    className: "h-6 w-6"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                    lineNumber: 804,
                                                                    columnNumber: 41
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                lineNumber: 803,
                                                                columnNumber: 37
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 799,
                                                            columnNumber: 33
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex-1 text-sm overflow-hidden",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "font-medium truncate",
                                                                    children: attachedFile.name
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                    lineNumber: 809,
                                                                    columnNumber: 37
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-xs text-muted-foreground",
                                                                    children: formatFileSize(attachedFile.size)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                    lineNumber: 810,
                                                                    columnNumber: 37
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 808,
                                                            columnNumber: 33
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                            variant: "ghost",
                                                            size: "icon",
                                                            className: "absolute top-1 right-1 h-6 w-6",
                                                            onClick: removeAttachment,
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircleIcon$3e$__["XCircleIcon"], {
                                                                className: "h-4 w-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                lineNumber: 813,
                                                                columnNumber: 37
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 812,
                                                            columnNumber: 33
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                    lineNumber: 798,
                                                    columnNumber: 29
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                                    onSubmit: handleFormSubmit,
                                                    className: "relative flex w-full items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Textarea"], {
                                                            ref: textareaRef,
                                                            id: "message",
                                                            placeholder: "Ask Anything",
                                                            value: input,
                                                            onChange: handleInputChange,
                                                            onKeyDown: handleKeyDown,
                                                            onPaste: handlePaste,
                                                            disabled: isLoading || isImproving,
                                                            rows: 1,
                                                            className: "resize-none pr-32 pl-10",
                                                            spellCheck: "true"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 819,
                                                            columnNumber: 29
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "absolute left-2.5 top-1/2 -translate-y-1/2",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                type: "button",
                                                                size: "icon",
                                                                variant: "ghost",
                                                                className: "h-8 w-8",
                                                                onClick: ()=>fileInputRef.current?.click(),
                                                                disabled: isLoading || isImproving,
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$paperclip$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Paperclip$3e$__["Paperclip"], {
                                                                        className: "h-4 w-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                        lineNumber: 834,
                                                                        columnNumber: 37
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "sr-only",
                                                                        children: "Attach file"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                        lineNumber: 835,
                                                                        columnNumber: 37
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                lineNumber: 833,
                                                                columnNumber: 33
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 832,
                                                            columnNumber: 29
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                    type: "button",
                                                                    size: "icon",
                                                                    variant: "ghost",
                                                                    className: "h-8 w-8",
                                                                    disabled: isLoading || isImproving || !input.trim(),
                                                                    onClick: handleImprovePrompt,
                                                                    children: [
                                                                        isImproving ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader$3e$__["Loader"], {
                                                                            className: "h-4 w-4 animate-spin"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                            lineNumber: 840,
                                                                            columnNumber: 52
                                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wand$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wand$3e$__["Wand"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                            lineNumber: 840,
                                                                            columnNumber: 98
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "sr-only",
                                                                            children: "Improve Prompt"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                            lineNumber: 841,
                                                                            columnNumber: 37
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                    lineNumber: 839,
                                                                    columnNumber: 33
                                                                }, this),
                                                                isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                    type: "button",
                                                                    size: "icon",
                                                                    onClick: handleCancelGeneration,
                                                                    variant: "destructive",
                                                                    className: "h-8 w-8",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Square$3e$__["Square"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                            lineNumber: 845,
                                                                            columnNumber: 41
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "sr-only",
                                                                            children: "Stop Generation"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                            lineNumber: 846,
                                                                            columnNumber: 41
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                    lineNumber: 844,
                                                                    columnNumber: 37
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                    type: "submit",
                                                                    size: "icon",
                                                                    disabled: isImproving || !input.trim() && !attachedFile,
                                                                    className: "h-8 w-8",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                            lineNumber: 850,
                                                                            columnNumber: 41
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "sr-only",
                                                                            children: "Send"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                            lineNumber: 851,
                                                                            columnNumber: 41
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                                    lineNumber: 849,
                                                                    columnNumber: 37
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                                            lineNumber: 838,
                                                            columnNumber: 29
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                                    lineNumber: 818,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ai-chatbot.tsx",
                                            lineNumber: 791,
                                            columnNumber: 25
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ai-chatbot.tsx",
                                        lineNumber: 790,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                lineNumber: 659,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ai-chatbot.tsx",
                        lineNumber: 601,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 600,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ai-chatbot.tsx",
                lineNumber: 599,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Dialog"], {
                open: isCanvasOpen,
                onOpenChange: setIsCanvasOpen,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogContent"], {
                    className: "sm:max-w-2xl",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogHeader"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogTitle"], {
                                    children: "Edit in Canvas"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                    lineNumber: 866,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogDescription"], {
                                    children: "View or edit the content in a larger space."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                    lineNumber: 867,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ai-chatbot.tsx",
                            lineNumber: 865,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Textarea"], {
                            value: canvasContent,
                            onChange: (e)=>setCanvasContent(e.target.value),
                            className: "min-h-[400px] text-base"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ai-chatbot.tsx",
                            lineNumber: 871,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogFooter"], {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogClose"], {
                                asChild: true,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "button",
                                    variant: "secondary",
                                    children: "Close"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ai-chatbot.tsx",
                                    lineNumber: 878,
                                    columnNumber: 23
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ai-chatbot.tsx",
                                lineNumber: 877,
                                columnNumber: 19
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ai-chatbot.tsx",
                            lineNumber: 876,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ai-chatbot.tsx",
                    lineNumber: 864,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ai-chatbot.tsx",
                lineNumber: 863,
                columnNumber: 8
            }, this)
        ]
    }, void 0, true);
}
_s(AiChatbot, "/kD1hRDDqZ+bzPMoIn73uxYi/Dk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$chatbot$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useChatbotStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$auth$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuthStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
_c = AiChatbot;
var _c;
__turbopack_context__.k.register(_c, "AiChatbot");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/ai-chatbot.tsx [app-client] (ecmascript, next/dynamic entry)": ((__turbopack_context__) => {

var { g: global, __dirname } = __turbopack_context__;
{
__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/ai-chatbot.tsx [app-client] (ecmascript)"));
}}),
}]);

//# sourceMappingURL=src_297d70b0._.js.map