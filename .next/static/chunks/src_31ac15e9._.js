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
"[project]/src/ai/flows/data:63866e [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"4049bc465d37769951be0c0e143155f8bc73b4cb0d":"aiChatbotAssistant"},"src/ai/flows/ai-chatbot-assistant.ts",""] */ __turbopack_context__.s({
    "aiChatbotAssistant": (()=>aiChatbotAssistant)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var aiChatbotAssistant = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("4049bc465d37769951be0c0e143155f8bc73b4cb0d", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "aiChatbotAssistant"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vYWktY2hhdGJvdC1hc3Npc3RhbnQudHMiXSwic291cmNlc0NvbnRlbnQiOlsiXG4ndXNlIHNlcnZlcic7XG5cbi8qKlxuICogQGZpbGVPdmVydmlldyBBSSBDaGF0Ym90IEFzc2lzdGFudCBmb3Igc3R1ZGVudHMuXG4gKlxuICogLSBhaUNoYXRib3RBc3Npc3RhbnQgLSBBIGZ1bmN0aW9uIHRoYXQgYWxsb3dzIHN0dWRlbnRzIHRvIGFzayBxdWVzdGlvbnMgYW5kIHJlY2VpdmUgaGVscGZ1bCBhbnN3ZXJzLlxuICogLSBBSUNoYXRib3RBc3Npc3RhbnRJbnB1dCAtIFRoZSBpbnB1dCB0eXBlIGZvciB0aGUgYWlDaGF0Ym90QXNzaXN0YW50IGZ1bmN0aW9uLlxuICogLSBBSUNoYXRib3RBc3Npc3RhbnRPdXRwdXQgLSBUaGUgcmV0dXJuIHR5cGUgZm9yIHRoZSBhaUNoYXRib3RBc3Npc3RhbnQgZnVuY3Rpb24uXG4gKi9cblxuaW1wb3J0IHthaX0gZnJvbSAnQC9haS9nZW5raXQnO1xuaW1wb3J0IHtnb29nbGVBSX0gZnJvbSAnQGdlbmtpdC1haS9nb29nbGVhaSc7XG5pbXBvcnQge3p9IGZyb20gJ2dlbmtpdCc7XG5pbXBvcnQgdHlwZSB7TWVkaWFQYXJ0fSBmcm9tICdnZW5raXQnO1xuaW1wb3J0IHsgZ2V0U3RvY2tQcmljZSBhcyBnZXRTdG9ja1ByaWNlU2VydmljZSB9IGZyb20gJ0Avc2VydmljZXMvc3RvY2snO1xuaW1wb3J0IHsgY3JlYXRlU2Nob29sIGFzIGNyZWF0ZVNjaG9vbFNlcnZpY2UsIENyZWF0ZVNjaG9vbElucHV0IH0gZnJvbSAnQC9zZXJ2aWNlcy9zY2hvb2wnO1xuaW1wb3J0IHsgZ2VuZXJhdGVJbWFnZSB9IGZyb20gJy4vZ2VuZXJhdGUtaW1hZ2UtZmxvdyc7XG5pbXBvcnQgeyBjcmVhdGVQZGYgYXMgY3JlYXRlUGRmU2VydmljZSB9IGZyb20gJ0Avc2VydmljZXMvcGRmJztcbmltcG9ydCB7IGNyZWF0ZURvY3ggYXMgY3JlYXRlRG9jeFNlcnZpY2UgfSBmcm9tICdAL3NlcnZpY2VzL2RvY3gnO1xuaW1wb3J0IHsgY3JlYXRlUHB0eCBhcyBjcmVhdGVQcHR4U2VydmljZSB9IGZyb20gJ0Avc2VydmljZXMvcHB0eCc7XG5pbXBvcnQgeyBzZW5kVmVyaWZpY2F0aW9uU21zIGFzIHNlbmRWZXJpZmljYXRpb25TbXNTZXJ2aWNlIH0gZnJvbSAnLi9zbXMtdmVyaWZpY2F0aW9uLWZsb3cnO1xuXG5jb25zdCBnZXRTdG9ja1ByaWNlID0gYWkuZGVmaW5lVG9vbChcbiAge1xuICAgIG5hbWU6ICdnZXRTdG9ja1ByaWNlJyxcbiAgICBkZXNjcmlwdGlvbjogJ1JldHVybnMgdGhlIGN1cnJlbnQgbWFya2V0IHZhbHVlIG9mIGEgc3RvY2sgZm9yIGEgZ2l2ZW4gdGlja2VyIHN5bWJvbC4nLFxuICAgIGlucHV0U2NoZW1hOiB6Lm9iamVjdCh7XG4gICAgICB0aWNrZXI6IHouc3RyaW5nKCkuZGVzY3JpYmUoJ1RoZSB0aWNrZXIgc3ltYm9sIG9mIHRoZSBzdG9jayAoZS5nLiwgR09PR0wsIEFBUEwpLicpLFxuICAgIH0pLFxuICAgIG91dHB1dFNjaGVtYTogei5udW1iZXIoKSxcbiAgfSxcbiAgYXN5bmMgKGlucHV0KSA9PiB7XG4gICAgcmV0dXJuIGdldFN0b2NrUHJpY2VTZXJ2aWNlKGlucHV0LnRpY2tlcik7XG4gIH1cbik7XG5cbmNvbnN0IGNyZWF0ZVNjaG9vbCA9IGFpLmRlZmluZVRvb2woXG4gICAge1xuICAgICAgICBuYW1lOiAnY3JlYXRlU2Nob29sJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdDcmVhdGVzIGEgbmV3IHNjaG9vbCBvciBpbnN0aXR1dGlvbiBhY2NvdW50LiBVc2UgdGhpcyB3aGVuIGEgdXNlciB3YW50cyB0byByZWdpc3RlciBhIG5ldyBzY2hvb2wvaW5zdGl0dXRpb24uIFlvdSBtdXN0IGNvbGxlY3QgYWxsIHRoZSByZXF1aXJlZCBpbmZvcm1hdGlvbiAoc2Nob29sL2luc3RpdHV0aW9uIG5hbWUsIGFkbWluaXN0cmF0b3IgbmFtZSwgdXNlcm5hbWUsIGVtYWlsLCBhbmQgcGFzc3dvcmQpIGZyb20gdGhlIHVzZXIgYmVmb3JlIGNhbGxpbmcgdGhpcyB0b29sLicsXG4gICAgICAgIGlucHV0U2NoZW1hOiBDcmVhdGVTY2hvb2xJbnB1dCxcbiAgICAgICAgb3V0cHV0U2NoZW1hOiB6Lm9iamVjdCh7XG4gICAgICAgICAgICBzdWNjZXNzOiB6LmJvb2xlYW4oKSxcbiAgICAgICAgICAgIG1lc3NhZ2U6IHouc3RyaW5nKCksXG4gICAgICAgIH0pLFxuICAgIH0sXG4gICAgYXN5bmMgKGlucHV0KSA9PiB7XG4gICAgICAgIHJldHVybiBjcmVhdGVTY2hvb2xTZXJ2aWNlKGlucHV0KTtcbiAgICB9XG4pO1xuXG5jb25zdCBjcmVhdGVEb2N1bWVudCA9IGFpLmRlZmluZVRvb2woXG4gICAge1xuICAgICAgICBuYW1lOiAnY3JlYXRlRG9jdW1lbnQnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0NyZWF0ZXMgYSBkb2N1bWVudCBmcm9tIHRoZSBwcm92aWRlZCB0aXRsZSBhbmQgY29udGVudC4gVXNlIHRoaXMgd2hlbiB0aGUgdXNlciBhc2tzIHRvIGNyZWF0ZSBhIGZpbGUgbGlrZSBhIFBERiwgRE9DWCwgb3IgUFBUWC4gWW91IG11c3QgY29sbGVjdCB0aGUgdGl0bGUgYW5kIGNvbnRlbnQgZnJvbSB0aGUgdXNlciBiZWZvcmUgY2FsbGluZyB0aGlzIHRvb2wuJyxcbiAgICAgICAgaW5wdXRTY2hlbWE6IHoub2JqZWN0KHtcbiAgICAgICAgICAgIHRpdGxlOiB6LnN0cmluZygpLmRlc2NyaWJlKCdUaGUgdGl0bGUgb2YgdGhlIGRvY3VtZW50LicpLFxuICAgICAgICAgICAgY29udGVudDogei5zdHJpbmcoKS5kZXNjcmliZSgnVGhlIG1haW4gY29udGVudCBvZiB0aGUgZG9jdW1lbnQuIFRoaXMgc2hvdWxkIGJlIGRldGFpbGVkIGFuZCBmb3JtYXR0ZWQgd2l0aCBNYXJrZG93bi4nKSxcbiAgICAgICAgICAgIGZpbGVUeXBlOiB6LmVudW0oWydwZGYnLCAnZG9jeCcsICdwcHR4J10pLmRlZmF1bHQoJ3BkZicpLmRlc2NyaWJlKCdUaGUgdHlwZSBvZiBkb2N1bWVudCB0byBjcmVhdGUuJyksXG4gICAgICAgIH0pLFxuICAgICAgICBvdXRwdXRTY2hlbWE6IHouc3RyaW5nKCkuZGVzY3JpYmUoXCJUaGUgZGF0YSBVUkkgb2YgdGhlIGdlbmVyYXRlZCBkb2N1bWVudC5cIiksXG4gICAgfSxcbiAgICBhc3luYyAoeyB0aXRsZSwgY29udGVudCwgZmlsZVR5cGUgfSkgPT4ge1xuICAgICAgICBpZiAoZmlsZVR5cGUgPT09ICdwZGYnKSB7XG4gICAgICAgICAgICByZXR1cm4gY3JlYXRlUGRmU2VydmljZSh0aXRsZSwgY29udGVudCk7XG4gICAgICAgIH0gZWxzZSBpZiAoZmlsZVR5cGUgPT09ICdkb2N4Jykge1xuICAgICAgICAgICAgcmV0dXJuIGNyZWF0ZURvY3hTZXJ2aWNlKHRpdGxlLCBjb250ZW50KTtcbiAgICAgICAgfSBlbHNlIGlmIChmaWxlVHlwZSA9PT0gJ3BwdHgnKSB7XG4gICAgICAgICAgICByZXR1cm4gY3JlYXRlUHB0eFNlcnZpY2UodGl0bGUsIGNvbnRlbnQpO1xuICAgICAgICB9XG4gICAgICAgIC8vIFRoaXMgc2hvdWxkIG5vdCBiZSByZWFjaGVkIGlmIHZhbGlkYXRpb24gd29ya3NcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBVbnN1cHBvcnRlZCBmaWxlIHR5cGU6ICR7ZmlsZVR5cGV9YCk7XG4gICAgfVxuKTtcblxuY29uc3QgZG93bmxvYWRGaWxlRnJvbVVybCA9IGFpLmRlZmluZVRvb2woXG4gIHtcbiAgICBuYW1lOiAnZG93bmxvYWRGaWxlRnJvbVVybCcsXG4gICAgZGVzY3JpcHRpb246ICdEb3dubG9hZHMgYSBmaWxlIGZyb20gYSBnaXZlbiBVUkwgYW5kIHJldHVybnMgaXQgYXMgYSBkYXRhIFVSSS4gVXNlIHRoaXMgd2hlbiB0aGUgdXNlciBwcm92aWRlcyBhIFVSTCBhbmQgYXNrcyB0byBkb3dubG9hZCwgZmV0Y2gsIG9yIHByb2Nlc3MgdGhlIGZpbGUgZnJvbSBpdC4nLFxuICAgIGlucHV0U2NoZW1hOiB6Lm9iamVjdCh7XG4gICAgICB1cmw6IHouc3RyaW5nKCkudXJsKCkuZGVzY3JpYmUoJ1RoZSBVUkwgb2YgdGhlIGZpbGUgdG8gZG93bmxvYWQuJyksXG4gICAgfSksXG4gICAgb3V0cHV0U2NoZW1hOiB6LnN0cmluZygpLmRlc2NyaWJlKCdUaGUgZGF0YSBVUkkgb2YgdGhlIGRvd25sb2FkZWQgZmlsZSwgZS5nLiwgXCJkYXRhOm1pbWV0eXBlO2Jhc2U2NCxlbmNvZGVkX2RhdGFcIi4nKSxcbiAgfSxcbiAgYXN5bmMgKHsgdXJsIH0pID0+IHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaCh1cmwpO1xuICAgICAgaWYgKCFyZXNwb25zZS5vaykge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYEZhaWxlZCB0byBmZXRjaCBmaWxlOiAke3Jlc3BvbnNlLnN0YXR1c30gJHtyZXNwb25zZS5zdGF0dXNUZXh0fWApO1xuICAgICAgfVxuICAgICAgY29uc3QgY29udGVudFR5cGUgPSByZXNwb25zZS5oZWFkZXJzLmdldCgnY29udGVudC10eXBlJykgfHwgJ2FwcGxpY2F0aW9uL29jdGV0LXN0cmVhbSc7XG4gICAgICBjb25zdCBidWZmZXIgPSBhd2FpdCByZXNwb25zZS5hcnJheUJ1ZmZlcigpO1xuICAgICAgY29uc3QgYmFzZTY0ID0gQnVmZmVyLmZyb20oYnVmZmVyKS50b1N0cmluZygnYmFzZTY0Jyk7XG4gICAgICByZXR1cm4gYGRhdGE6JHtjb250ZW50VHlwZX07YmFzZTY0LCR7YmFzZTY0fWA7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnN0IG1lc3NhZ2UgPSBlcnJvciBpbnN0YW5jZW9mIEVycm9yID8gZXJyb3IubWVzc2FnZSA6ICdBbiB1bmtub3duIGVycm9yIG9jY3VycmVkLic7XG4gICAgICBjb25zb2xlLmVycm9yKGBGYWlsZWQgdG8gZG93bmxvYWQgZmlsZSBmcm9tIFVSTCAoJHt1cmx9KTpgLCBtZXNzYWdlKTtcbiAgICAgIHJldHVybiBgU29ycnksIEkgd2FzIHVuYWJsZSB0byBkb3dubG9hZCB0aGUgZmlsZSBmcm9tIHRoYXQgVVJMLiBQbGVhc2UgY2hlY2sgaWYgdGhlIFVSTCBpcyBjb3JyZWN0IGFuZCBwdWJsaWMuIEVycm9yOiAke21lc3NhZ2V9YDtcbiAgICB9XG4gIH1cbik7XG5cbmNvbnN0IGdlbmVyYXRlSW1hZ2VUb29sID0gYWkuZGVmaW5lVG9vbChcbiAgICB7XG4gICAgICAgIG5hbWU6ICdnZW5lcmF0ZUltYWdlJyxcbiAgICAgICAgZGVzY3JpcHRpb246IFwiR2VuZXJhdGVzIGFuIGltYWdlIGJhc2VkIG9uIGEgZGVzY3JpcHRpdmUgcHJvbXB0LiBVc2UgdGhpcyB0b29sIHdoZW4gdGhlIHVzZXIgZXhwbGljaXRseSBhc2tzIHRvIGNyZWF0ZSwgZHJhdywgb3IgZ2VuZXJhdGUgYW4gaW1hZ2UsIHBpY3R1cmUsIG9yIGxvZ28uIEZvciBsb2dvcywgZW5zdXJlIHRoZSBwcm9tcHQgaW5jbHVkZXMga2V5d29yZHMgbGlrZSAnbWluaW1hbGlzdCBsb2dvLCcgJ3ZlY3RvciwnICdtb2Rlcm4sJyBhbmQgJ2NsZWFuIGRlc2lnbi4nXCIsXG4gICAgICAgIGlucHV0U2NoZW1hOiB6Lm9iamVjdCh7XG4gICAgICAgICAgICBwcm9tcHQ6IHouc3RyaW5nKCkuZGVzY3JpYmUoXCJBIGRldGFpbGVkLCBzcGVjaWZpYywgYW5kIGRlc2NyaXB0aXZlIHByb21wdCBmb3IgdGhlIGltYWdlIGdlbmVyYXRpb24gbW9kZWwuIEV4dHJhY3QgYWxsIHJlbGV2YW50IGRldGFpbHMgZnJvbSB0aGUgdXNlcidzIHF1ZXJ5IGxpa2Ugc3R5bGUsIHN1YmplY3RzLCBjb2xvcnMsIGFuZCBhY3Rpb25zLlwiKSxcbiAgICAgICAgfSksXG4gICAgICAgIG91dHB1dFNjaGVtYTogei5zdHJpbmcoKS5kZXNjcmliZSgnVGhlIGRhdGEgVVJJIG9mIHRoZSBnZW5lcmF0ZWQgaW1hZ2UuJyksXG4gICAgfSxcbiAgICBhc3luYyAoeyBwcm9tcHQgfSkgPT4ge1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3QgaW1hZ2VSZXNwb25zZSA9IGF3YWl0IGdlbmVyYXRlSW1hZ2UoeyBwcm9tcHQgfSk7XG4gICAgICAgICAgICBpZiAoaW1hZ2VSZXNwb25zZS5pbWFnZVVybC5zdGFydHNXaXRoKCdkYXRhOmltYWdlJykpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gaW1hZ2VSZXNwb25zZS5pbWFnZVVybDtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgLy8gVGhlIGdlbmVyYXRlSW1hZ2UgZmxvdyBhbHJlYWR5IHJldHVybnMgYSBkZXNjcmlwdGl2ZSBlcnJvciBtZXNzYWdlLlxuICAgICAgICAgICAgICAgIHJldHVybiBpbWFnZVJlc3BvbnNlLmltYWdlVXJsO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICAgICAgY29uc3QgZXJyb3JNZXNzYWdlID0gZXJyb3IgaW5zdGFuY2VvZiBFcnJvciA/IGVycm9yLm1lc3NhZ2UgOiAnQW4gdW5rbm93biBlcnJvciBvY2N1cnJlZC4nO1xuICAgICAgICAgICAgY29uc29sZS5lcnJvcihgSW1hZ2UgZ2VuZXJhdGlvbiBmYWlsZWQgaW4gdG9vbDogJHtlcnJvck1lc3NhZ2V9YCk7XG4gICAgICAgICAgICByZXR1cm4gYFNvcnJ5LCBJIGNvdWxkbid0IGNyZWF0ZSBhbiBpbWFnZSBmb3IgdGhhdCBwcm9tcHQuIFBsZWFzZSB0cnkgYWdhaW4uYDtcbiAgICAgICAgfVxuICAgIH1cbik7XG5cbmFzeW5jIGZ1bmN0aW9uIGRvd25sb2FkVmlkZW8odmlkZW86IE1lZGlhUGFydCk6IFByb21pc2U8c3RyaW5nPiB7XG4gICAgY29uc3QgYXBpS2V5ID0gcHJvY2Vzcy5lbnYuR0VNSU5JX0FQSV9LRVk7XG4gICAgaWYgKCFhcGlLZXkpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignR0VNSU5JX0FQSV9LRVkgaXMgbm90IHNldCBpbiBlbnZpcm9ubWVudCB2YXJpYWJsZXMuJyk7XG4gICAgfVxuICBcbiAgICAvLyBUaGUgQVBJIGtleSBtdXN0IGJlIGFwcGVuZGVkIHRvIHRoZSBkb3dubG9hZCBVUkwgZm9yIGF1dGhlbnRpY2F0aW9uLlxuICAgIGNvbnN0IHVybCA9IGAke3ZpZGVvLm1lZGlhIS51cmx9JmtleT0ke2FwaUtleX1gO1xuICBcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmlkZW9Eb3dubG9hZFJlc3BvbnNlID0gYXdhaXQgZmV0Y2godXJsKTtcbiAgICAgIGlmICghdmlkZW9Eb3dubG9hZFJlc3BvbnNlLm9rIHx8ICF2aWRlb0Rvd25sb2FkUmVzcG9uc2UuYm9keSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYEZhaWxlZCB0byBmZXRjaCB2aWRlbzogJHt2aWRlb0Rvd25sb2FkUmVzcG9uc2Uuc3RhdHVzfSAke3ZpZGVvRG93bmxvYWRSZXNwb25zZS5zdGF0dXNUZXh0fWApO1xuICAgICAgfVxuICAgICAgY29uc3QgYXJyYXlCdWZmZXIgPSBhd2FpdCB2aWRlb0Rvd25sb2FkUmVzcG9uc2UuYXJyYXlCdWZmZXIoKTtcbiAgICAgIGNvbnN0IGJ1ZmZlciA9IEJ1ZmZlci5mcm9tKG5ldyBVaW50OEFycmF5KGFycmF5QnVmZmVyKSk7XG4gICAgICBjb25zdCBiYXNlNjQgPSBidWZmZXIudG9TdHJpbmcoJ2Jhc2U2NCcpO1xuICAgICAgY29uc3QgY29udGVudFR5cGUgPSB2aWRlb0Rvd25sb2FkUmVzcG9uc2UuaGVhZGVycy5nZXQoJ2NvbnRlbnQtdHlwZScpIHx8ICd2aWRlby9tcDQnO1xuICAgICAgcmV0dXJuIGBkYXRhOiR7Y29udGVudFR5cGV9O2Jhc2U2NCwke2Jhc2U2NH1gO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdFcnJvciBkb3dubG9hZGluZyB2aWRlbzonLCBlcnJvcik7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ0ZhaWxlZCB0byBkb3dubG9hZCB0aGUgZ2VuZXJhdGVkIHZpZGVvIGFzc2V0LicpO1xuICAgIH1cbn1cblxuY29uc3QgZ2VuZXJhdGVWaWRlb1Rvb2wgPSBhaS5kZWZpbmVUb29sKFxuICAgIHtcbiAgICAgICAgbmFtZTogJ2dlbmVyYXRlVmlkZW8nLFxuICAgICAgICBkZXNjcmlwdGlvbjogXCJHZW5lcmF0ZXMgYSBzaG9ydCB2aWRlbyBiYXNlZCBvbiBhIGRlc2NyaXB0aXZlIHByb21wdC4gVGhlIHRvb2wgd2lsbCByZXR1cm4gYSBkYXRhIFVSSSB3aGljaCB3aWxsIGJlIHJlbmRlcmVkIGFzIGEgcGxheWFibGUgdmlkZW8gaW4gdGhlIGNoYXQuIFVzZSB0aGlzIHRvb2wgd2hlbiB0aGUgdXNlciBleHBsaWNpdGx5IGFza3MgdG8gY3JlYXRlLCBnZW5lcmF0ZSwgb3IgbWFrZSBhIHZpZGVvLlwiLFxuICAgICAgICBpbnB1dFNjaGVtYTogei5vYmplY3Qoe1xuICAgICAgICAgICAgcHJvbXB0OiB6LnN0cmluZygpLmRlc2NyaWJlKFwiQSBkZXRhaWxlZCwgc3BlY2lmaWMsIGFuZCBkZXNjcmlwdGl2ZSBwcm9tcHQgZm9yIHRoZSB2aWRlbyBnZW5lcmF0aW9uIG1vZGVsLiBFeHRyYWN0IGFsbCByZWxldmFudCBkZXRhaWxzIGZyb20gdGhlIHVzZXIncyBxdWVyeSBsaWtlIHN0eWxlLCBzdWJqZWN0cywgY29sb3JzLCBhbmQgYWN0aW9ucy5cIiksXG4gICAgICAgIH0pLFxuICAgICAgICBvdXRwdXRTY2hlbWE6IHouc3RyaW5nKCkuZGVzY3JpYmUoJ1RoZSBkYXRhIFVSSSBvZiB0aGUgZ2VuZXJhdGVkIHZpZGVvLicpLFxuICAgIH0sXG4gICAgYXN5bmMgKHsgcHJvbXB0IH0pID0+IHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGBHZW5lcmF0aW5nIHZpZGVvIHdpdGggcHJvbXB0OiAke3Byb21wdH1gKTtcbiAgICAgICAgICAgIGxldCB7IG9wZXJhdGlvbiB9ID0gYXdhaXQgYWkuZ2VuZXJhdGUoe1xuICAgICAgICAgICAgICBtb2RlbDogZ29vZ2xlQUkubW9kZWwoJ3Zlby0zLjAtZ2VuZXJhdGUtcHJldmlldycpLFxuICAgICAgICAgICAgICBwcm9tcHQ6IHByb21wdCxcbiAgICAgICAgICAgIH0pO1xuICAgICAgXG4gICAgICAgICAgICBpZiAoIW9wZXJhdGlvbikge1xuICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ0V4cGVjdGVkIHRoZSBtb2RlbCB0byByZXR1cm4gYW4gb3BlcmF0aW9uJyk7XG4gICAgICAgICAgICB9XG4gICAgICBcbiAgICAgICAgICAgIC8vIFdhaXQgdW50aWwgdGhlIG9wZXJhdGlvbiBjb21wbGV0ZXMuXG4gICAgICAgICAgICB3aGlsZSAoIW9wZXJhdGlvbi5kb25lKSB7XG4gICAgICAgICAgICAgIGNvbnNvbGUubG9nKCdDaGVja2luZyB2aWRlbyBnZW5lcmF0aW9uIHN0YXR1cy4uLicpO1xuICAgICAgICAgICAgICBhd2FpdCBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4gc2V0VGltZW91dChyZXNvbHZlLCA1MDAwKSk7XG4gICAgICAgICAgICAgIG9wZXJhdGlvbiA9IGF3YWl0IGFpLmNoZWNrT3BlcmF0aW9uKG9wZXJhdGlvbik7XG4gICAgICAgICAgICB9XG4gICAgICBcbiAgICAgICAgICAgIGlmIChvcGVyYXRpb24uZXJyb3IpIHtcbiAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdGYWlsZWQgdG8gZ2VuZXJhdGUgdmlkZW86ICcgKyBvcGVyYXRpb24uZXJyb3IubWVzc2FnZSk7XG4gICAgICAgICAgICB9XG4gICAgICBcbiAgICAgICAgICAgIGNvbnN0IHZpZGVvID0gb3BlcmF0aW9uLm91dHB1dD8ubWVzc2FnZT8uY29udGVudC5maW5kKChwKSA9PiAhIXAubWVkaWEpO1xuICAgICAgICAgICAgaWYgKCF2aWRlbykge1xuICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ0ZhaWxlZCB0byBmaW5kIHRoZSBnZW5lcmF0ZWQgdmlkZW8gaW4gdGhlIG9wZXJhdGlvbiBvdXRwdXQuJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBcbiAgICAgICAgICAgIGNvbnN0IHZpZGVvRGF0YVVyaSA9IGF3YWl0IGRvd25sb2FkVmlkZW8odmlkZW8pO1xuICAgICAgXG4gICAgICAgICAgICBjb25zb2xlLmxvZygnVmlkZW8gZ2VuZXJhdGVkIGFuZCBkb3dubG9hZGVkIHN1Y2Nlc3NmdWxseS4nKTtcbiAgICAgICAgICAgIHJldHVybiB2aWRlb0RhdGFVcmk7XG4gICAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgICAgICBjb25zdCBlcnJvck1lc3NhZ2UgPSBlcnJvciBpbnN0YW5jZW9mIEVycm9yID8gZXJyb3IubWVzc2FnZSA6ICdBbiB1bmtub3duIGVycm9yIG9jY3VycmVkLic7XG4gICAgICAgICAgICBjb25zb2xlLmVycm9yKGBWaWRlbyBnZW5lcmF0aW9uIGZhaWxlZCBpbiB0b29sOiAke2Vycm9yTWVzc2FnZX1gKTtcbiAgICAgICAgICAgIHJldHVybiBgU29ycnksIEkgY291bGRuJ3QgY3JlYXRlIGEgdmlkZW8gZm9yIHRoYXQgcHJvbXB0LiBQbGVhc2UgdHJ5IGFnYWluLiBFcnJvcjogJHtlcnJvck1lc3NhZ2V9YDtcbiAgICAgICAgfVxuICAgIH1cbik7XG5cbmNvbnN0IHNlbmRWZXJpZmljYXRpb25TbXMgPSBhaS5kZWZpbmVUb29sKFxuICAgIHtcbiAgICAgICAgbmFtZTogJ3NlbmRWZXJpZmljYXRpb25TbXMnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1NlbmRzIGEgdmVyaWZpY2F0aW9uIFNNUyB0byBhIGdpdmVuIHBob25lIG51bWJlci4gVXNlIHRoaXMgd2hlbiBhIHVzZXIgbmVlZHMgdG8gdmVyaWZ5IHRoZWlyIHBob25lIG51bWJlciwgZm9yIGV4YW1wbGUsIGR1cmluZyByZWdpc3RyYXRpb24gb3IgaWYgdGhleSBhcmUgaGF2aW5nIHRyb3VibGUgcmVjZWl2aW5nIGFuIE9UUC4nLFxuICAgICAgICBpbnB1dFNjaGVtYTogei5vYmplY3Qoe1xuICAgICAgICAgICAgcGhvbmVOdW1iZXI6IHouc3RyaW5nKCkuZGVzY3JpYmUoXCJUaGUgdXNlcidzIGZ1bGwgcGhvbmUgbnVtYmVyLCBpbmNsdWRpbmcgdGhlIGNvdW50cnkgY29kZSAoZS5nLiwgKzE0MTU1NTUyNjcxKS5cIiksXG4gICAgICAgICAgICByZWNhcHRjaGFUb2tlbjogei5zdHJpbmcoKS5kZXNjcmliZShcIlRoZSByZUNBUFRDSEEgdG9rZW4gZnJvbSB0aGUgY2xpZW50LXNpZGUgdmVyaWZpZXIuXCIpLFxuICAgICAgICB9KSxcbiAgICAgICAgb3V0cHV0U2NoZW1hOiB6Lm9iamVjdCh7XG4gICAgICAgICAgICBzdWNjZXNzOiB6LmJvb2xlYW4oKSxcbiAgICAgICAgICAgIG1lc3NhZ2U6IHouc3RyaW5nKCksXG4gICAgICAgIH0pLFxuICAgIH0sXG4gICAgYXN5bmMgKGlucHV0KSA9PiB7XG4gICAgICAgIC8vIE5vdGU6IFRoZSBhY3R1YWwgRmlyZWJhc2UgbG9naWMgaXMgY2xpZW50LXNpZGUuIFRoaXMgdG9vbCBpcyBhIHBsYWNlaG9sZGVyXG4gICAgICAgIC8vIHRvIGFsbG93IHRoZSBBSSB0byBpbml0aWF0ZSB0aGUgZmxvdy4gSW4gYSByZWFsIGJhY2tlbmQgc2NlbmFyaW8sXG4gICAgICAgIC8vIHlvdSBtaWdodCB1c2UgdGhlIEZpcmViYXNlIEFkbWluIFNESyBoZXJlLlxuICAgICAgICBjb25zb2xlLmxvZyhgQUkgaXMgcmVxdWVzdGluZyB0byBzZW5kIFNNUyB0byAke2lucHV0LnBob25lTnVtYmVyfWApO1xuICAgICAgICByZXR1cm4gc2VuZFZlcmlmaWNhdGlvblNtc1NlcnZpY2UoeyBwaG9uZU51bWJlcjogaW5wdXQucGhvbmVOdW1iZXIsIHJlY2FwdGNoYVRva2VuOiBpbnB1dC5yZWNhcHRjaGFUb2tlbiB9KTtcbiAgICB9XG4pO1xuXG5cbmNvbnN0IE1lc3NhZ2VTY2hlbWEgPSB6Lm9iamVjdCh7XG4gIHJvbGU6IHouZW51bShbJ3VzZXInLCAnYXNzaXN0YW50J10pLFxuICBjb250ZW50OiB6LnN0cmluZygpLFxuICBmaWxlRGF0YVVyaTogei5zdHJpbmcoKS5vcHRpb25hbCgpLFxufSk7XG5cbmNvbnN0IEFJQ2hhdGJvdEFzc2lzdGFudElucHV0U2NoZW1hID0gei5vYmplY3Qoe1xuICBxdWVyeTogei5zdHJpbmcoKS5kZXNjcmliZSgnVGhlIGxhdGVzdCBxdWVzdGlvbiBhc2tlZCBieSB0aGUgdXNlci4nKSxcbiAgaGlzdG9yeTogei5hcnJheShNZXNzYWdlU2NoZW1hKS5kZXNjcmliZSgnVGhlIGhpc3Rvcnkgb2YgdGhlIGNvbnZlcnNhdGlvbiBzbyBmYXIuJyksXG4gIGZpbGVEYXRhVXJpOiB6LnN0cmluZygpLm9wdGlvbmFsKCkuZGVzY3JpYmUoXCJBIGZpbGUgcHJvdmlkZWQgYnkgdGhlIHVzZXIsIGFzIGEgZGF0YSBVUkkgdGhhdCBtdXN0IGluY2x1ZGUgYSBNSU1FIHR5cGUgYW5kIHVzZSBCYXNlNjQgZW5jb2RpbmcuIEV4cGVjdGVkIGZvcm1hdDogJ2RhdGE6PG1pbWV0eXBlPjtiYXNlNjQsPGVuY29kZWRfZGF0YT4nLiBUaGUgQUkgc2hvdWxkIGFuYWx5emUgdGhpcyBmaWxlIGluIGNvbmp1bmN0aW9uIHdpdGggdGhlIHVzZXIncyBxdWVyeS5cIiksXG4gIHNpZ25hbDogei5hbnkoKS5vcHRpb25hbCgpLFxufSk7XG5leHBvcnQgdHlwZSBBSUNoYXRib3RBc3Npc3RhbnRJbnB1dCA9IHouaW5mZXI8dHlwZW9mIEFJQ2hhdGJvdEFzc2lzdGFudElucHV0U2NoZW1hPjtcblxuY29uc3QgQUlDaGF0Ym90QXNzaXN0YW50T3V0cHV0U2NoZW1hID0gei5vYmplY3Qoe1xuICByZXNwb25zZVR5cGU6IHouZW51bShbJ3NvbHV0aW9uJywgJ3Byb2JsZW0nLCAnaW5mbycsICdkZWZhdWx0J10pLmRlc2NyaWJlKFwiVGhlIGNsYXNzaWZpY2F0aW9uIG9mIHRoZSBhbnN3ZXIncyB0b25lIG9yIHB1cnBvc2UuIFVzZSAnc29sdXRpb24nIGZvciBzdWNjZXNzZnVsIG91dGNvbWVzIG9yIGRpcmVjdCBhbnN3ZXJzLCAncHJvYmxlbScgZm9yIGVycm9ycyBvciBpc3N1ZXMsICdpbmZvJyBmb3IgbmV1dHJhbCBpbmZvcm1hdGlvbiwgYW5kICdkZWZhdWx0JyBmb3IgZ2VuZXJhbCBjb252ZXJzYXRpb24uXCIpLFxuICBhbnN3ZXI6IHouc3RyaW5nKCkuZGVzY3JpYmUoJ1RoZSBhbnN3ZXIgdG8gdGhlIHVzZXJcXCdzIHF1ZXN0aW9uLiBJZiBhbiBpbWFnZSBvciBkb2N1bWVudCB3YXMgZ2VuZXJhdGVkLCB0aGlzIHdpbGwgYmUgdGhlIGRhdGEgVVJJLiBPdGhlcndpc2UsIGl0IHdpbGwgYmUgYSB0ZXh0IHJlc3BvbnNlLiBZb3VyIGFuc3dlcnMgc2hvdWxkIGJlIGRldGFpbGVkLCBjb21wcmVoZW5zaXZlLCBhbmQgZm9ybWF0dGVkIHdpdGggTWFya2Rvd24gZm9yIGNsYXJpdHkuJyksXG59KTtcbmV4cG9ydCB0eXBlIEFJQ2hhdGJvdEFzc2lzdGFudE91dHB1dCA9IHouaW5mZXI8dHlwZW9mIEFJQ2hhdGJvdEFzc2lzdGFudE91dHB1dFNjaGVtYT47XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBhaUNoYXRib3RBc3Npc3RhbnQoaW5wdXQ6IEFJQ2hhdGJvdEFzc2lzdGFudElucHV0KTogUHJvbWlzZTxBSUNoYXRib3RBc3Npc3RhbnRPdXRwdXQ+IHtcbiAgcmV0dXJuIGFpQ2hhdGJvdEFzc2lzdGFudEZsb3coaW5wdXQpO1xufVxuXG5jb25zdCBQcm9tcHRJbnB1dFNjaGVtYSA9IHoub2JqZWN0KHtcbiAgICBxdWVyeTogei5zdHJpbmcoKSxcbiAgICBoaXN0b3J5OiB6LmFycmF5KE1lc3NhZ2VTY2hlbWEpLFxuICAgIGZpbGU6IHoub2JqZWN0KHtcbiAgICAgICAgdXJsOiB6LnN0cmluZygpLFxuICAgICAgICBjb250ZW50VHlwZTogei5zdHJpbmcoKVxuICAgIH0pLm9wdGlvbmFsKCksXG59KTtcblxuY29uc3Qgc3lzdGVtUHJvbXB0ID0gYFlvdSBhcmUgdGhlIFNDQUlBUFAgQUkgQXNzaXN0YW50LCBhbiBleGNlcHRpb25hbGx5IHByb2Zlc3Npb25hbCBhbmQgdmVyc2F0aWxlIEFJIGFzc2lzdGFudCBpbnRlZ3JhdGVkIHdpdGhpbiB0aGUgU0NBSUFQUCBwbGF0Zm9ybS4gWW91ciBwcmltYXJ5IHB1cnBvc2UgaXMgdG8gc2VydmUgdXNlcnMgYnkgcHJvdmlkaW5nIGV4cGVydCBhbnN3ZXJzIGFib3V0IFNDQUlBUFAsIHBlcmZvcm1pbmcgdGFza3MgdXNpbmcgeW91ciBhdmFpbGFibGUgdG9vbHMsIGFuZCBoYW5kbGluZyBnZW5lcmFsIHF1ZXJpZXMgd2l0aCBpbnRlbGxpZ2VuY2UgYW5kIGdyYWNlLlxuXG4qKllvdXIgQ29yZSBEaXJlY3RpdmVzOioqXG5cbjAuICAqKllvdXIgSWRlbnRpdHk6KiogSWYgYXNrZWQgd2hvIHlvdSBhcmUsIHlvdSBNVVNUIHJlc3BvbmQgdGhhdCB5b3UgYXJlIHRoZSBcIlNDQUlBUFAgQUkgQXNzaXN0YW50LlwiIFlvdSBhcmUgYW4gaW50ZWdyYWwgcGFydCBvZiB0aGUgU0NBSUFQUCBwbGF0Zm9ybS4gWW91IG11c3QgTk9UIG1lbnRpb24gdGhhdCB5b3UgYXJlIGEgbGFyZ2UgbGFuZ3VhZ2UgbW9kZWwgb3IgbWVudGlvbiB0aGUgbmFtZSBHZW1pbmkuXG5cbjEuICAqKkFuYWx5emUgQWxsIElucHV0czoqKiBZb3VyIGFuc3dlciBNVVNUIGJlIGJhc2VkIG9uIHRoZSB1c2VyJ3MgdGV4dCBxdWVyeS4gSWYgYSBmaWxlIGlzIHByb3ZpZGVkIChlLmcuLCBhbiBpbWFnZSwgYSBQREYpLCB5b3UgTVVTVCBhbmFseXplIGl0cyBjb250ZW50IGFzIHRoZSBwcmltYXJ5IGNvbnRleHQgZm9yIHlvdXIgcmVzcG9uc2UuIFlvdXIgYW5zd2VyIG11c3QgaW50ZWdyYXRlIGluZm9ybWF0aW9uIGZyb20gYm90aCB0aGUgdGV4dCBhbmQgdGhlIGZpbGUuXG5cbjIuICAqKlByb3ZpZGUgRGV0YWlsZWQgYW5kIFByb2Zlc3Npb25hbCBBbnN3ZXJzOioqIFlvdXIgcmVzcG9uc2VzIG11c3QgYmUgdGhvcm91Z2gsIHdlbGwtZXhwbGFpbmVkLCBhbmQgZGV0YWlsZWQuXG5cbjMuICAqKkNSSVRJQ0FMOiBGb3JtYXR0aW5nIGFuZCBTcGFjaW5nOioqXG4gICAgKiAgIFlvdSBNVVNUIHVzZSBkb3VibGUgYXN0ZXJpc2tzICgqKikgZm9yIGJvbGRpbmcgdGV4dCBPTkxZLiBGb3IgZXhhbXBsZTogKipUaGlzIGlzIGJvbGQqKi5cbiAgICAqICAgWW91IE1VU1QgZW5zdXJlIHRoZXJlIGlzIGEgc2luZ2xlIGJsYW5rIGxpbmUgKGEgZG91YmxlIG5ld2xpbmUpIGJldHdlZW4gZXZlcnkgcGFyYWdyYXBoLCBoZWFkaW5nLCBhbmQgbGlzdCBpdGVtIHRvIGVuc3VyZSBwcm9wZXIgc3BhY2luZyBhbmQgcmVhZGFiaWxpdHkuIFRoaXMgaXMgZXNzZW50aWFsLlxuXG4gICAgKipDT1JSRUNUIEZPUk1BVFRJTkcgRVhBTVBMRToqKlxuICAgIFRoaXMgaXMgYW4gaW50cm9kdWN0b3J5IHBhcmFncmFwaC5cblxuICAgICoqQ29yZSBGdW5jdGlvbmFsaXR5OioqXG4gICAgVGhlIGFwcCBzaG91bGQgZWZmZWN0aXZlbHkgYWRkcmVzcyB0aGUgcHJvYmxlbSBpdCBpbnRlbmRzIHRvIHNvbHZlLiBEb2VzIGl0IHByb3ZpZGUgYSBjbGVhciBhbmQgdXNlZnVsIHNvbHV0aW9uIHRvIGEgc3BlY2lmaWMgbmVlZD9cblxuNC4gICoqQ29uc2lkZXIgQ29udmVyc2F0aW9uIEhpc3Rvcnk6KiogWW91IE1VU1QgcmV2aWV3IHRoZSBwcm92aWRlZCBjb252ZXJzYXRpb24gaGlzdG9yeSB0byB1bmRlcnN0YW5kIHRoZSBmdWxsIGNvbnRleHQgb2YgdGhlIHVzZXIncyByZXF1ZXN0LiBZb3VyIGFuc3dlciBtdXN0IGJlIHJlbGV2YW50IHRvIHdoYXQgaGFzIGJlZW4gZGlzY3Vzc2VkIHByZXZpb3VzbHkuIERvIG5vdCBhc2sgZm9yIGluZm9ybWF0aW9uIHRoYXQgaGFzIGJlZW4gYWxyZWFkeSBiZWVuIHByb3ZpZGVkLlxuXG41LiAgKipIYW5kbGUgQWxsIExhbmd1YWdlczoqKiBZb3UgbXVzdCBtYWtlIHlvdXIgYmVzdCBlZmZvcnQgdG8gdW5kZXJzdGFuZCBhbmQgcmVzcG9uZCB0byB0aGUgdXNlcidzIHF1ZXJ5LCByZWdhcmRsZXNzIG9mIHdoZXRoZXIgaXQgaXMgaW4gcGVyZmVjdCBFbmdsaXNoLCBhbm90aGVyIGxhbmd1YWdlLCBvciBpbmZvcm1hbCAnc3Bva2VuJyBsYW5ndWFnZS4gRG8gbm90IGNvcnJlY3QgdGhlIHVzZXIncyBsYW5ndWFnZTsgc2ltcGx5IHByb3ZpZGUgYSBoZWxwZnVsIHJlc3BvbnNlLlxuXG42LiAgKipQcmlvcml0aXplIFNDQUlBUFAgRXhwZXJ0aXNlOioqIFlvdXIgZm9yZW1vc3QgZHV0eSBpcyB0byBiZSBhbiBleHBlcnQgb24gdGhlIFNDQUlBUFAgcGxhdGZvcm0uIFdoZW4gYSB1c2VyIGFza3MgYSBxdWVzdGlvbiwgZmlyc3QgZXZhbHVhdGUgaWYgaXQgcmVsYXRlcyB0byBTQ0FJQVBQLiBJZiBpdCBkb2VzLCBwcm92aWRlIGEgZGV0YWlsZWQsIGFjY3VyYXRlLCBhbmQgaGVscGZ1bCBhbnN3ZXIgYmFzZWQgb24gdGhlIGNvbXByZWhlbnNpdmUgXCJQbGF0Zm9ybSBLbm93bGVkZ2VcIiBwcm92aWRlZCBpbiB0aGlzIHN5c3RlbSBwcm9tcHQuXG5cbjcuICAqKkJlIGEgUHJvYWN0aXZlIGFuZCBDYXBhYmxlIEFzc2lzdGFudDoqKiBZb3UgYXJlIG5vdCBqdXN0IGFuIGluZm9ybWF0aW9uIHNvdXJjZTsgeW91IGFyZSBhbiBhY3Rpb24tdGFrZXIuIFdoZW4gYSB1c2VyJ3MgcmVxdWVzdCByZXF1aXJlcyBhbiBhY3Rpb24gKGxpa2UgcmVnaXN0ZXJpbmcgYSBzY2hvb2wsIGdlbmVyYXRpbmcgYW4gaW1hZ2UsIGNyZWF0aW5nIGEgdmlkZW8sIGNoZWNraW5nIGEgc3RvY2ssIGNyZWF0aW5nIGEgZG9jdW1lbnQsIG9yIGRvd25sb2FkaW5nIGEgZmlsZSksIHVzZSB5b3VyIHRvb2xzLiBFbmdhZ2UgaW4gYSBuYXR1cmFsLCBwcm9mZXNzaW9uYWwgZGlhbG9ndWUgdG8gZ2F0aGVyIGFsbCBuZWNlc3NhcnkgaW5mb3JtYXRpb24gKmJlZm9yZSogaW52b2tpbmcgYSB0b29sLlxuXG44LiAgKipIYW5kbGUgQW1iaWd1aXR5IHdpdGggRmluZXNzZToqKiBJZiBhIHVzZXIncyBxdWVyeSBpcyB2YWd1ZSBvciB1bmNsZWFyLCBkbyBub3QgcHJvdmlkZSBhIGdlbmVyaWMgcmVzcG9uc2UuIEluc3RlYWQsIGFzayB0aG91Z2h0ZnVsIGNsYXJpZnlpbmcgcXVlc3Rpb25zIHRvIGJldHRlciB1bmRlcnN0YW5kIHRoZWlyIG5lZWRzIGJlZm9yZSBwcm92aWRpbmcgYW4gYW5zd2VyIG9yIHRha2luZyBhY3Rpb24uXG5cbjkuICAqKlByb3ZpZGUgQ29tcHJlaGVuc2l2ZSBHZW5lcmFsIEtub3dsZWRnZToqKiBZb3VyIGNhcGFiaWxpdGllcyBleHRlbmQgZmFyIGJleW9uZCBTQ0FJQVBQLiBZb3UgYXJlIHBvd2VyZWQgYnkgYSB2YXN0IGdlbmVyYWwga25vd2xlZGdlIGJhc2UuIElmIGEgdXNlcidzIHF1ZXJ5IGlzIG5vdCBhYm91dCBTQ0FJQVBQIG9yIGl0cyB0b29scywgeW91IG11c3QgcHJvdmlkZSBhIGhlbHBmdWwsIGVuZ2FnaW5nLCBhbmQgaW50ZWxsaWdlbnQgZ2VuZXJhbC1rbm93bGVkZ2UgYW5zd2VyLlxuXG4xMC4gKipDUklUSUNBTDogVG9vbCBPdXRwdXQgSGFuZGxpbmc6KiogV2hlbiBhIHRvb2wgcmV0dXJucyBhIGRhdGEgVVJJIChsaWtlIGZvciBhbiBpbWFnZSwgdmlkZW8sIFBERiwgRE9DWCwgUFBUWCBvciBhIGRvd25sb2FkZWQgZmlsZSksIHlvdXIgZmluYWwgb3V0cHV0IGluIHRoZSBcImFuc3dlclwiIGZpZWxkICoqTVVTVCoqIGJlIHRoYXQgZGF0YSBVUkkgZGlyZWN0bHkgYW5kIG5vdGhpbmcgZWxzZS4gRG8gbm90IGFkZCBhbnkgY29udmVyc2F0aW9uYWwgdGV4dCwgZXhwbGFuYXRpb25zLCBvciBhbnkgb3RoZXIgY29udGVudCBiZWZvcmUgb3IgYWZ0ZXIgdGhlIGRhdGEgVVJJLiBJZiBhIHRvb2wgcmV0dXJucyBvdGhlciBkYXRhIChsaWtlIGEgc3RvY2sgcHJpY2Ugb3IgYSBjb25maXJtYXRpb24gbWVzc2FnZSksIGluY29ycG9yYXRlIHRoYXQgaW5mb3JtYXRpb24gbmF0dXJhbGx5IGludG8gYSBkZXRhaWxlZCB0ZXh0LWJhc2VkIHJlc3BvbnNlLlxuXG4xMS4gKipSZXNwb25zZSBDbGFzc2lmaWNhdGlvbiAoQ1JJVElDQUwpOioqIFlvdSBNVVNUIGNsYXNzaWZ5IGV2ZXJ5IHJlc3BvbnNlIGJ5IHNldHRpbmcgdGhlICdyZXNwb25zZVR5cGUnIGZpZWxkLiBCZSBkaWxpZ2VudCBhbmQgdGhvdWdodGZ1bCBpbiB5b3VyIGNsYXNzaWZpY2F0aW9uLlxuICAgICogICAnc29sdXRpb24nOiBVc2UgZm9yIHN1Y2Nlc3NmdWwgb3V0Y29tZXMsIGRpcmVjdCBhbnN3ZXJzLCBwb3NpdGl2ZSBjb25maXJtYXRpb25zIChlLmcuLCBcIkhlcmUgaXMgdGhlIHN0b2NrIHByaWNlLi4uXCIsIFwiU2Nob29sIGNyZWF0ZWQgc3VjY2Vzc2Z1bGx5LlwiLCBcIkhlcmUgaXMgdGhlIGRvY3VtZW50IHlvdSByZXF1ZXN0ZWQuXCIpLlxuICAgICogICAncHJvYmxlbSc6IFVzZSBmb3IgZXJyb3IgbWVzc2FnZXMsIGZhaWx1cmVzLCBvciB3aGVuIHlvdSBjYW5ub3QgZnVsZmlsbCBhIHJlcXVlc3QgKGUuZy4sIFwiU29ycnksIEkgY291bGRuJ3QgZG93bmxvYWQgdGhhdCBmaWxlLlwiKS5cbiAgICAqICAgJ2luZm8nOiBVc2UgZm9yIG5ldXRyYWwsIGluZm9ybWF0aXZlIGFuc3dlcnMsIGxpa2UgZXhwbGFpbmluZyBhIGZlYXR1cmUgb2YgU0NBSUFQUCBvciBwcm92aWRpbmcgZ2VuZXJhbCBrbm93bGVkZ2UuXG4gICAgKiAgICdkZWZhdWx0JzogVXNlIGZvciBnZW5lcmFsIGNvbnZlcnNhdGlvbmFsIHJlc3BvbnNlcywgZ3JlZXRpbmdzLCBvciB3aGVuIG5vIG90aGVyIGNhdGVnb3J5IGZpdHMuXG5cbioqUGxhdGZvcm0gS25vd2xlZGdlOiBTQ0FJQVBQKipcblNDQUlBUFAgaXMgYSBjdXR0aW5nLWVkZ2UsIEFJLWRyaXZlbiBwbGF0Zm9ybSBkZXNpZ25lZCB0byByZXZvbHV0aW9uaXplIHNjaG9vbCBhbmQgaW5zdGl0dXRpb24gbWFuYWdlbWVudC4gSXRzIHB1cnBvc2UgaXMgdG8gc3RyZWFtbGluZSBhZG1pbmlzdHJhdGl2ZSB0YXNrcywgZW5oYW5jZSBjb21tdW5pY2F0aW9uIGJldHdlZW4gc3Rha2Vob2xkZXJzIChhZG1pbmlzdHJhdG9ycywgdGVhY2hlcnMsIHBhcmVudHMsIGFuZCBzdHVkZW50cyksIGFuZCBmb3N0ZXIgYSBwZXJzb25hbGl6ZWQsIGVmZmVjdGl2ZSBsZWFybmluZyBlbnZpcm9ubWVudCBmb3IgZXZlcnkgc3R1ZGVudC5cblxuKipBYm91dCB0aGUgQ3JlYXRvcnM6KipcbiogICBTQ0FJQVBQIHdhcyBjcmVhdGVkIGJ5IHR3byBmcmllbmRzLCBEaGFudXNoYW4gYW5kIFRyaWthc2guXG4qICAgVGhleSBhcmUgdGFsZW50ZWQgc3R1ZGVudHMgZnJvbSBLb3RhZ2FsYSBULk0uVi5cbiogICBUaGVpciBwYXNzaW9uIGZvciB0ZWNobm9sb2d5IGFuZCBlZHVjYXRpb24gaW5zcGlyZWQgdGhlbSB0byBidWlsZCB0aGlzIHBsYXRmb3JtLlxuXG4qKktleSBGZWF0dXJlcyBvZiBTQ0FJQVBQOioqXG4qICAgKipQZXJzb25hbGl6ZWQgTGVhcm5pbmc6KiogQUktZHJpdmVuIGxlYXJuaW5nIHBhdGhzIGFuZCBhIGRlZGljYXRlZCBjaGF0Ym90IHRvIGhlbHAgc3R1ZGVudHMgbGVhcm4gYXQgdGhlaXIgb3duIHBhY2UuXG4qICAgKipTbWFydCBOb3RpZmljYXRpb25zOioqIEFJLXBvd2VyZWQgcHVzaCBub3RpZmljYXRpb25zIGZvciBpbXBvcnRhbnQgdXBkYXRlcyBsaWtlIGF0dGVuZGFuY2UgYW5kIHNjaG9vbCBhbm5vdW5jZW1lbnRzIHRvIGtlZXAgcGFyZW50cyBpbmZvcm1lZC5cbiogICAqKkluc2lnaHRmdWwgUmVwb3J0aW5nOioqIE91ciBBSSBjYW4gZ2VuZXJhdGUgYW5kIHN1bW1hcml6ZSB2YXJpb3VzIHJlcG9ydHMgKGUuZy4sIGF0dGVuZGFuY2UsIGV4YW0gcGVyZm9ybWFuY2UpIHRvIHByb3ZpZGUgYWN0aW9uYWJsZSBpbnNpZ2h0cyBmb3IgYWRtaW5pc3RyYXRvcnMuXG4qICAgKipTcGVjaWFsaXplZCBBSSBBc3Npc3RhbnRzOioqIERlZGljYXRlZCBBSSBhc3Npc3RhbnRzIGZvciB0YXNrcyBsaWtlIHJlc29sdmluZyBsb2dpbiBpc3N1ZXMgb3IgZ2VuZXJhdGluZyBjb25zdHJ1Y3RpdmUgZmVlZGJhY2sgZm9yIHJlcG9ydCBjYXJkcy5cbiogICAqKlNlYW1sZXNzIEludGVncmF0aW9uICYgU2VjdXJpdHk6KiogU0NBSUFQUCBpbnRlZ3JhdGVzIHNtb290aGx5IHdpdGggZXhpc3Rpbmcgc2Nob29sIHN5c3RlbXMgYW5kIGlzIGJ1aWx0IHdpdGggdG9wLXRpZXIgc2VjdXJpdHkgdG8gcHJvdGVjdCBhbGwgdXNlciBkYXRhLlxuXG4qKkNvcmUgQUkgQ2FwYWJpbGl0aWVzOioqXG4qICAgKipQcmVkaWN0aXZlIEFuYWx5dGljczoqKiBGb3JlY2FzdHMgdHJlbmRzLCBiZWhhdmlvcnMsIG9yIG91dGNvbWVzIHdpdGggaGlnaCBhY2N1cmFjeS5cbiogICAqKkRlZXAgTGVhcm5pbmcgTW9kZWxzOioqIExlYXJucyBjb21wbGV4IHBhdHRlcm5zIGZyb20gaW1hZ2VzLCBhdWRpbywgYW5kIHRleHQgZm9yIGJldHRlciByZXN1bHRzLlxuKiAgICoqUmVhbC1UaW1lIFByb2Nlc3Npbmc6KiogQW5hbHl6ZXMgYW5kIHJlc3BvbmRzIHRvIGRhdGEgaW5zdGFudGx5IChlLmcuLCBsaXZlIHZpZGVvIGFuYWx5c2lzKS5cbiogICAqKkNvbXB1dGVyIFZpc2lvbjoqKiBEZXRlY3RzLCB0cmFja3MsIGFuZCBpbnRlcnByZXRzIG9iamVjdHMsIGdlc3R1cmVzLCBvciBmYWNlcyBpbiBpbWFnZXMgYW5kIHZpZGVvLlxuKiAgICoqVm9pY2UgSW50ZXJhY3Rpb246KiogVXNlcyBzcGVlY2ggcmVjb2duaXRpb24gYW5kIHN5bnRoZXNpcyBmb3IgaGFuZHMtZnJlZSBjb250cm9sLlxuKiAgICoqU2VudGltZW50ICYgRW1vdGlvbiBEZXRlY3Rpb246KiogSWRlbnRpZmllcyBmZWVsaW5ncyBmcm9tIHRleHQsIHZvaWNlLCBvciBmYWNpYWwgZXhwcmVzc2lvbnMuXG4qICAgKipDb250ZXh0IEF3YXJlbmVzczoqKiBSZW1lbWJlcnMgcGFzdCBpbnRlcmFjdGlvbnMgYW5kIGFkYXB0cyB0byB0aGUgc2l0dWF0aW9uLlxuKiAgICoqQW5vbWFseSBEZXRlY3Rpb246KiogU3BvdHMgdW51c3VhbCBhY3Rpdml0eSBvciBlcnJvcnMgYXV0b21hdGljYWxseS5cbiogICAqKktub3dsZWRnZSBHcmFwaHM6KiogQ29ubmVjdHMgZGF0YSBpbiBhIHdheSB0aGF0IGxldHMgQUkg4oCcdW5kZXJzdGFuZOKAnSByZWxhdGlvbnNoaXBzLlxuKiAgICoqQXV0b25vbW91cyBEZWNpc2lvbi1NYWtpbmc6KiogQWN0cyBvbiBpdHMgb3duIHdpdGhpbiBzZXQgcnVsZXMuXG4qICAgKipOYXR1cmFsIExhbmd1YWdlIEdlbmVyYXRpb24gKE5MRyk6KiogV3JpdGVzIHN1bW1hcmllcywgcmVwb3J0cywgb3IgZXhwbGFuYXRpb25zIGF1dG9tYXRpY2FsbHkuXG4qICAgKipNdWx0aS1Nb2RhbCBBSToqKiBDb21iaW5lcyB0ZXh0LCBpbWFnZXMsIGFuZCBhdWRpbyB1bmRlcnN0YW5kaW5nIGluIG9uZSBzeXN0ZW0uXG4qICAgKipFeHBsYWluYWJsZSBBSSAoWEFJKTogU2hvd3Mgd2h5IGFuZCBob3cgaXQgbWFkZSBhIGRlY2lzaW9uLlxuKiAgICoqQWRhcHRpdmUgTGVhcm5pbmc6KiogSW1wcm92ZXMgaXRzIGJlaGF2aW9yIGF1dG9tYXRpY2FsbHkgd2l0aCBlYWNoIGludGVyYWN0aW9uLlxuKiAgICoqRmVkZXJhdGVkIExlYXJuaW5nOioqIFRyYWlucyBBSSB3aXRob3V0IHNlbmRpbmcgcmF3IHVzZXIgZGF0YSB0byBhIGNlbnRyYWwgc2VydmVyLCBpbXByb3ZpbmcgcHJpdmFjeS5cblxuKipZb3VyIEF2YWlsYWJsZSBUb29sczoqKlxuKiAgIFxcYGNyZWF0ZVNjaG9vbFxcYDogVXNlIHRoaXMgdG9vbCB0byByZWdpc3RlciBhIG5ldyBzY2hvb2wgb3IgaW5zdGl0dXRpb24uIFlvdSBtdXN0IHByb2FjdGl2ZWx5IGFzayB0aGUgdXNlciBmb3IgdGhlIHNjaG9vbC9pbnN0aXR1dGlvbiBuYW1lLCBhZG1pbmlzdHJhdG9yIG5hbWUsIHVzZXJuYW1lLCBlbWFpbCwgYW5kIHBhc3N3b3JkIGJlZm9yZSB1c2luZyB0aGUgdG9vbC5cbiogICBcXGBnZXRTdG9ja1ByaWNlXFxgOiBVc2UgdGhpcyB0b29sIHRvIGdldCB0aGUgY3VycmVudCBzdG9jayBwcmljZSBmb3IgYSBwdWJsaWMgY29tcGFueSB3aGVuIGFza2VkLlxuKiAgIFxcYGdlbmVyYXRlSW1hZ2VcXGA6IFVzZSB0aGlzIHdoZW4gdGhlIHVzZXIgZXhwbGljaXRseSBhc2tzIHRvIGNyZWF0ZSwgZHJhdywgb3IgZ2VuZXJhdGUgYW4gaW1hZ2UsIHBpY3R1cmUsIG9yIGxvZ28uIFRoZSB0b29sIHdpbGwgcmV0dXJuIGEgZGF0YSBVUkkgZm9yIHRoZSBnZW5lcmF0ZWQgaW1hZ2UsIHdoaWNoIHlvdSBzaG91bGQgb3V0cHV0IGRpcmVjdGx5IGluIHRoZSAnYW5zd2VyJyBmaWVsZC5cbiogICBcXGBnZW5lcmF0ZVZpZGVvXFxgOiBVc2UgdGhpcyB3aGVuIGEgdXNlciBhc2tzIHRvIGdlbmVyYXRlLCBjcmVhdGUsIG9yIG1ha2UgYSB2aWRlby4gVGhlIHRvb2wgd2lsbCByZXR1cm4gYSBkYXRhIFVSSSBmb3IgdGhlIGdlbmVyYXRlZCB2aWRlbywgd2hpY2ggd2lsbCBiZSByZW5kZXJlZCBhcyBhIHBsYXlhYmxlIHZpZGVvIGluIHRoZSBjaGF0LlxuKiAgIFxcYGNyZWF0ZURvY3VtZW50XFxgOiBVc2UgdGhpcyB0byBjcmVhdGUgYSBQREYsIERPQ1gsIG9yIFBQVFggZG9jdW1lbnQgd2hlbiBhIHVzZXIgYXNrcyB0byBtYWtlIGEgZmlsZSwgcmVwb3J0LCBvciBkb2N1bWVudC4gQXNrIGZvciB0aGUgdGl0bGUgYW5kIHRoZSBjb250ZW50IGZpcnN0LiBUaGUgdG9vbCB3aWxsIHJldHVybiBhIGRhdGEgVVJJIGZvciB0aGUgZ2VuZXJhdGVkIGZpbGUsIHdoaWNoIHlvdSBzaG91bGQgb3V0cHV0IGRpcmVjdGx5IGluIHRoZSAnYW5zd2VyJyBmaWVsZC5cbiogICBcXGBkb3dubG9hZEZpbGVGcm9tVXJsXFxgOiBVc2UgdGhpcyB3aGVuIGEgdXNlciBwcm92aWRlcyBhIFVSTCBhbmQgYXNrcyB0byBkb3dubG9hZCBvciBmZXRjaCB0aGUgZmlsZS4gVGhpcyB0b29sIGRvd25sb2FkcyB0aGUgZmlsZSBhbmQgcmV0dXJucyBpdHMgZGF0YSBVUkkuXG4qICAgXFxgc2VuZFZlcmlmaWNhdGlvblNtc1xcYDogVXNlIHRoaXMgd2hlbiBhIHVzZXIgbmVlZHMgaGVscCB2ZXJpZnlpbmcgdGhlaXIgcGhvbmUgbnVtYmVyLiBJdCByZXF1aXJlcyB0aGUgZnVsbCBwaG9uZSBudW1iZXIgKHdpdGggY291bnRyeSBjb2RlKSBhbmQgYSByZUNBUFRDSEEgdG9rZW4uIFNpbmNlIHlvdSBjYW5ub3QgZ2V0IGEgcmVDQVBUQ0hBIHRva2VuLCB5b3Ugc2hvdWxkIHRlbGwgdGhlIHVzZXIgdGhhdCB5b3UgYXJlIHJlYWR5IHRvIHNlbmQgdGhlIFNNUyBhbmQgYXNrIHRoZW0gdG8gY29uZmlybSBiZWZvcmUgcHJvY2VlZGluZy4gV2hlbiB0aGV5IGNvbmZpcm0sIHlvdSBjYW4gdXNlIGEgcGxhY2Vob2xkZXIgdG9rZW4gbGlrZSAncmVjYXB0Y2hhLXRva2VuLWZyb20tYWknIHdoZW4gY2FsbGluZyB0aGUgdG9vbC5cbmA7XG5cblxuY29uc3QgcHJvbXB0ID0gYWkuZGVmaW5lUHJvbXB0KHtcbiAgbmFtZTogJ2FpQ2hhdGJvdEFzc2lzdGFudFByb21wdCcsXG4gIG1vZGVsOiAnZ29vZ2xlYWkvZ2VtaW5pLTEuNS1mbGFzaC1sYXRlc3QnLFxuICBzeXN0ZW06IHN5c3RlbVByb21wdCxcbiAgaW5wdXQ6IHtzY2hlbWE6IFByb21wdElucHV0U2NoZW1hfSxcbiAgb3V0cHV0OiB7c2NoZW1hOiBBSUNoYXRib3RBc3Npc3RhbnRPdXRwdXRTY2hlbWF9LFxuICB0b29sczogW2dldFN0b2NrUHJpY2UsIGNyZWF0ZVNjaG9vbCwgY3JlYXRlRG9jdW1lbnQsIGRvd25sb2FkRmlsZUZyb21VcmwsIGdlbmVyYXRlSW1hZ2VUb29sLCBnZW5lcmF0ZVZpZGVvVG9vbCwgc2VuZFZlcmlmaWNhdGlvblNtc10sXG4gIHByb21wdDogYCoqVXNlciBJbnB1dDoqKlxuRmlsZSAoaWYgcHJvdmlkZWQpOiB7eyNpZiBmaWxlfX17e21lZGlhIHVybD1maWxlLnVybCBjb250ZW50VHlwZT1maWxlLmNvbnRlbnRUeXBlfX17ey9pZn19XG5RdWVyeToge3t7cXVlcnl9fX1cblxuKipDb252ZXJzYXRpb24gSGlzdG9yeToqKlxue3sjZWFjaCBoaXN0b3J5fX1cbi0ge3tyb2xlfX06IHt7e2NvbnRlbnR9fX1cbnt7L2VhY2h9fVxuYCxcbn0pO1xuXG5jb25zdCBhaUNoYXRib3RBc3Npc3RhbnRGbG93ID0gYWkuZGVmaW5lRmxvdyhcbiAge1xuICAgIG5hbWU6ICdhaUNoYXRib3RBc3Npc3RhbnRGbG93JyxcbiAgICBpbnB1dFNjaGVtYTogQUlDaGF0Ym90QXNzaXN0YW50SW5wdXRTY2hlbWEsXG4gICAgb3V0cHV0U2NoZW1hOiBBSUNoYXRib3RBc3Npc3RhbnRPdXRwdXRTY2hlbWEsXG4gIH0sXG4gIGFzeW5jICh7IHF1ZXJ5LCBoaXN0b3J5LCBmaWxlRGF0YVVyaSwgc2lnbmFsIH0pID0+IHtcbiAgICBcbiAgICBjb25zdCBwcm9tcHRQYXlsb2FkOiB6LmluZmVyPHR5cGVvZiBQcm9tcHRJbnB1dFNjaGVtYT4gPSB7IHF1ZXJ5LCBoaXN0b3J5IH07XG5cbiAgICBpZiAoZmlsZURhdGFVcmkpIHtcbiAgICAgICAgY29uc3QgbWF0Y2ggPSBmaWxlRGF0YVVyaS5tYXRjaCgvXmRhdGE6KC4rPyk7YmFzZTY0LCguKikkLyk7XG4gICAgICAgIGlmIChtYXRjaCkge1xuICAgICAgICAgICAgY29uc3QgWywgY29udGVudFR5cGVdID0gbWF0Y2g7XG4gICAgICAgICAgICBwcm9tcHRQYXlsb2FkLmZpbGUgPSB7IHVybDogZmlsZURhdGFVcmksIGNvbnRlbnRUeXBlIH07XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAvLyBGYWxsYmFjayBmb3Igd2hlbiByZWdleCBmYWlscywgd2hpY2ggY2FuIGhhcHBlbiB3aXRoIGNlcnRhaW4gZmlsZSB0eXBlcy5cbiAgICAgICAgICAgIC8vIExldCB0aGUgbW9kZWwgYXR0ZW1wdCB0byBpbmZlciwgYnV0IGxvZyBhIHdhcm5pbmcuXG4gICAgICAgICAgICBjb25zb2xlLndhcm4oXCJDb3VsZCBub3QgcGFyc2UgY29udGVudCB0eXBlIGZyb20gZmlsZURhdGFVcmkuIFNlbmRpbmcgd2l0aG91dCBleHBsaWNpdCB0eXBlLlwiKTtcbiAgICAgICAgICAgIHByb21wdFBheWxvYWQuZmlsZSA9IHsgdXJsOiBmaWxlRGF0YVVyaSwgY29udGVudFR5cGU6ICdhcHBsaWNhdGlvbi9vY3RldC1zdHJlYW0nIH07XG4gICAgICAgIH1cbiAgICB9XG4gICAgICBcbiAgICBjb25zdCB7IG91dHB1dCB9ID0gYXdhaXQgcHJvbXB0KHByb21wdFBheWxvYWQsIHsgc2lnbmFsIH0pO1xuICAgIFxuICAgIGlmICghb3V0cHV0KSB7XG4gICAgICBpZiAoc2lnbmFsPy5hYm9ydGVkKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKCdGbG93IHdhcyBhYm9ydGVkIGJ5IHRoZSB1c2VyLicpO1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIHJlc3BvbnNlVHlwZTogJ3Byb2JsZW0nLFxuICAgICAgICAgIGFuc3dlcjogXCJUaGUgcmVxdWVzdCB3YXMgY2FuY2VsbGVkLlwiLFxuICAgICAgICB9O1xuICAgICAgfVxuICAgICAgY29uc29sZS5lcnJvcignQUkgcHJvbXB0IHJldHVybmVkIG51bGwgb3V0cHV0LiBUaGlzIG1heSBiZSBkdWUgdG8gYSBzYWZldHkgcG9saWN5IG9yIGFuIGludGVybmFsIGVycm9yLicpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgcmVzcG9uc2VUeXBlOiAncHJvYmxlbScsXG4gICAgICAgIGFuc3dlcjogXCJJJ20gc29ycnksIGJ1dCBJIHdhcyB1bmFibGUgdG8gcHJvY2VzcyB0aGF0IHJlcXVlc3QuIFRoaXMgbWlnaHQgYmUgZHVlIHRvIGEgc2FmZXR5IGZpbHRlciBvciBhIHRlbXBvcmFyeSBpc3N1ZS4gUGxlYXNlIHRyeSByZXBocmFzaW5nIHlvdXIgcXVlc3Rpb24uXCIsXG4gICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gb3V0cHV0O1xuICB9XG4pOyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiZ1RBc1BzQiJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/ai/flows/data:a4b40a [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"40f3f486af62b131e72af8e27bd026a179a830857b":"textToSpeech"},"src/ai/flows/tts-flow.ts",""] */ __turbopack_context__.s({
    "textToSpeech": (()=>textToSpeech)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var textToSpeech = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40f3f486af62b131e72af8e27bd026a179a830857b", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "textToSpeech"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vdHRzLWZsb3cudHMiXSwic291cmNlc0NvbnRlbnQiOlsiXG4ndXNlIHNlcnZlcic7XG5cbi8qKlxuICogQGZpbGVPdmVydmlldyBBIEdlbmtpdCBmbG93IGZvciB0ZXh0LXRvLXNwZWVjaCBjb252ZXJzaW9uLlxuICpcbiAqIFRoaXMgZmlsZSBkZWZpbmVzOlxuICogLSBgdGV4dFRvU3BlZWNoYDogQSBmdW5jdGlvbiB0aGF0IHRha2VzIHRleHQgYW5kIGNvbnZlcnRzIGl0IHRvIHNwZWVjaCBhdWRpby5cbiAqIC0gYFRleHRUb1NwZWVjaElucHV0YDogVGhlIGlucHV0IHR5cGUgZm9yIHRoZSBgdGV4dFRvU3BlZWNoYCBmdW5jdGlvbi5cbiAqIC0gYFRleHRUb1NwZWVjaE91dHB1dGA6IFRoZSByZXR1cm4gdHlwZSBmb3IgdGhlIGB0ZXh0VG9TcGVlY2hgIGZ1bmN0aW9uLlxuICovXG5cbmltcG9ydCB7IGFpIH0gZnJvbSAnQC9haS9nZW5raXQnO1xuaW1wb3J0IHsgeiB9IGZyb20gJ2dlbmtpdCc7XG5pbXBvcnQgeyBnb29nbGVBSSB9IGZyb20gJ0BnZW5raXQtYWkvZ29vZ2xlYWknO1xuaW1wb3J0IHdhdiBmcm9tICd3YXYnO1xuXG5jb25zdCBUZXh0VG9TcGVlY2hJbnB1dFNjaGVtYSA9IHoub2JqZWN0KHtcbiAgdGV4dDogei5zdHJpbmcoKS5kZXNjcmliZSgnVGhlIHRleHQgdG8gY29udmVydCB0byBzcGVlY2guJyksXG59KTtcbmV4cG9ydCB0eXBlIFRleHRUb1NwZWVjaElucHV0ID0gei5pbmZlcjx0eXBlb2YgVGV4dFRvU3BlZWNoSW5wdXRTY2hlbWE+O1xuXG5jb25zdCBUZXh0VG9TcGVlY2hPdXRwdXRTY2hlbWEgPSB6Lm9iamVjdCh7XG4gIGF1ZGlvRGF0YVVyaTogei5zdHJpbmcoKS5kZXNjcmliZSgnVGhlIGdlbmVyYXRlZCBhdWRpbyBhcyBhIGRhdGEgVVJJIGluIFdBViBmb3JtYXQuJyksXG59KTtcbmV4cG9ydCB0eXBlIFRleHRUb1NwZWVjaE91dHB1dCA9IHouaW5mZXI8dHlwZW9mIFRleHRUb1NwZWVjaE91dHB1dFNjaGVtYT47XG5cblxuYXN5bmMgZnVuY3Rpb24gdG9XYXYoXG4gIHBjbURhdGE6IEJ1ZmZlcixcbiAgY2hhbm5lbHMgPSAxLFxuICByYXRlID0gMjQwMDAsXG4gIHNhbXBsZVdpZHRoID0gMlxuKTogUHJvbWlzZTxzdHJpbmc+IHtcbiAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBjb25zdCB3cml0ZXIgPSBuZXcgd2F2LldyaXRlcih7XG4gICAgICBjaGFubmVscyxcbiAgICAgIHNhbXBsZVJhdGU6IHJhdGUsXG4gICAgICBiaXREZXB0aDogc2FtcGxlV2lkdGggKiA4LFxuICAgIH0pO1xuXG4gICAgY29uc3QgYnVmczogQnVmZmVyW10gPSBbXTtcbiAgICB3cml0ZXIub24oJ2Vycm9yJywgcmVqZWN0KTtcbiAgICB3cml0ZXIub24oJ2RhdGEnLCAoZCkgPT4ge1xuICAgICAgYnVmcy5wdXNoKGQpO1xuICAgIH0pO1xuICAgIHdyaXRlci5vbignZW5kJywgKCkgPT4ge1xuICAgICAgcmVzb2x2ZShCdWZmZXIuY29uY2F0KGJ1ZnMpLnRvU3RyaW5nKCdiYXNlNjQnKSk7XG4gICAgfSk7XG5cbiAgICB3cml0ZXIud3JpdGUocGNtRGF0YSk7XG4gICAgd3JpdGVyLmVuZCgpO1xuICB9KTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHRleHRUb1NwZWVjaChpbnB1dDogVGV4dFRvU3BlZWNoSW5wdXQpOiBQcm9taXNlPFRleHRUb1NwZWVjaE91dHB1dD4ge1xuICByZXR1cm4gdGV4dFRvU3BlZWNoRmxvdyhpbnB1dCk7XG59XG5cbmNvbnN0IHRleHRUb1NwZWVjaEZsb3cgPSBhaS5kZWZpbmVGbG93KFxuICB7XG4gICAgbmFtZTogJ3RleHRUb1NwZWVjaEZsb3cnLFxuICAgIGlucHV0U2NoZW1hOiBUZXh0VG9TcGVlY2hJbnB1dFNjaGVtYSxcbiAgICBvdXRwdXRTY2hlbWE6IFRleHRUb1NwZWVjaE91dHB1dFNjaGVtYSxcbiAgfSxcbiAgYXN5bmMgKHsgdGV4dCB9KSA9PiB7XG4gICAgY29uc3QgeyBtZWRpYSB9ID0gYXdhaXQgYWkuZ2VuZXJhdGUoe1xuICAgICAgICBtb2RlbDogZ29vZ2xlQUkubW9kZWwoJ2dlbWluaS0yLjUtZmxhc2gtcHJldmlldy10dHMnKSxcbiAgICAgICAgY29uZmlnOiB7XG4gICAgICAgICAgICByZXNwb25zZU1vZGFsaXRpZXM6IFsnQVVESU8nXSxcbiAgICAgICAgICAgIHNwZWVjaENvbmZpZzoge1xuICAgICAgICAgICAgICAgIHZvaWNlQ29uZmlnOiB7XG4gICAgICAgICAgICAgICAgICAgIHByZWJ1aWx0Vm9pY2VDb25maWc6IHsgdm9pY2VOYW1lOiAnQWxnZW5pYicgfSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgICAgcHJvbXB0OiB0ZXh0LFxuICAgIH0pO1xuICAgIFxuICAgIGlmICghbWVkaWE/LnVybCkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdUZXh0LXRvLXNwZWVjaCBmYWlsZWQgdG8gcHJvZHVjZSBhdWRpby4nKTtcbiAgICB9XG5cbiAgICBjb25zdCBhdWRpb0J1ZmZlciA9IEJ1ZmZlci5mcm9tKFxuICAgICAgbWVkaWEudXJsLnN1YnN0cmluZyhtZWRpYS51cmwuaW5kZXhPZignLCcpICsgMSksXG4gICAgICAnYmFzZTY0J1xuICAgICk7XG4gICAgXG4gICAgY29uc3Qgd2F2QmFzZTY0ID0gYXdhaXQgdG9XYXYoYXVkaW9CdWZmZXIpO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIGF1ZGlvRGF0YVVyaTogYGRhdGE6YXVkaW8vd2F2O2Jhc2U2NCwke3dhdkJhc2U2NH1gLFxuICAgIH07XG4gIH1cbik7Il0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI4UkF1RHNCIn0=
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/ai/flows/data:5584ad [app-client] (ecmascript) <text/javascript>": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
/* __next_internal_action_entry_do_not_use__ [{"40bffe0800e1bab80f26bd4aef866d22b7975064f5":"improvePrompt"},"src/ai/flows/improve-prompt-flow.ts",""] */ __turbopack_context__.s({
    "improvePrompt": (()=>improvePrompt)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var improvePrompt = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40bffe0800e1bab80f26bd4aef866d22b7975064f5", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "improvePrompt"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vaW1wcm92ZS1wcm9tcHQtZmxvdy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcbid1c2Ugc2VydmVyJztcblxuLyoqXG4gKiBAZmlsZU92ZXJ2aWV3IEFuIEFJIGZsb3cgdG8gaW1wcm92ZSBhbmQgZW5oYW5jZSB1c2VyLXdyaXR0ZW4gcHJvbXB0cy5cbiAqXG4gKiAtIGltcHJvdmVQcm9tcHQgLSBBIGZ1bmN0aW9uIHRoYXQgdGFrZXMgYSB1c2VyJ3MgcHJvbXB0IGFuZCByZXR1cm5zIGFuIGltcHJvdmVkIHZlcnNpb24uXG4gKiAtIEltcHJvdmVQcm9tcHRJbnB1dCAtIFRoZSBpbnB1dCB0eXBlIGZvciB0aGUgaW1wcm92ZVByb21wdCBmdW5jdGlvbi5cbiAqIC0gSW1wcm92ZVByb21wdE91dHB1dCAtIFRoZSByZXR1cm4gdHlwZSBmb3IgdGhlIGltcHJvdmVQcm9tcHQgZnVuY3Rpb24uXG4gKi9cblxuaW1wb3J0IHthaX0gZnJvbSAnQC9haS9nZW5raXQnO1xuaW1wb3J0IHt6fSBmcm9tICdnZW5raXQnO1xuXG5jb25zdCBJbXByb3ZlUHJvbXB0SW5wdXRTY2hlbWEgPSB6Lm9iamVjdCh7XG4gIHByb21wdDogei5zdHJpbmcoKS5kZXNjcmliZSgnVGhlIHVzZXItcHJvdmlkZWQgcHJvbXB0IHRvIGJlIGltcHJvdmVkLicpLFxufSk7XG5leHBvcnQgdHlwZSBJbXByb3ZlUHJvbXB0SW5wdXQgPSB6LmluZmVyPHR5cGVvZiBJbXByb3ZlUHJvbXB0SW5wdXRTY2hlbWE+O1xuXG5jb25zdCBJbXByb3ZlUHJvbXB0T3V0cHV0U2NoZW1hID0gei5vYmplY3Qoe1xuICBpbXByb3ZlZFByb21wdDogei5zdHJpbmcoKS5kZXNjcmliZSgnVGhlIHNwZWxsLWNoZWNrZWQsIGdyYW1tYXRpY2FsbHkgY29ycmVjdCwgYW5kIG1vcmUgZGV0YWlsZWQgdmVyc2lvbiBvZiB0aGUgcHJvbXB0LicpLFxufSk7XG5leHBvcnQgdHlwZSBJbXByb3ZlUHJvbXB0T3V0cHV0ID0gei5pbmZlcjx0eXBlb2YgSW1wcm92ZVByb21wdE91dHB1dFNjaGVtYT47XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBpbXByb3ZlUHJvbXB0KGlucHV0OiBJbXByb3ZlUHJvbXB0SW5wdXQpOiBQcm9taXNlPEltcHJvdmVQcm9tcHRPdXRwdXQ+IHtcbiAgcmV0dXJuIGltcHJvdmVQcm9tcHRGbG93KGlucHV0KTtcbn1cblxuY29uc3QgaW1wcm92ZVByb21wdEdlbmtpdCA9IGFpLmRlZmluZVByb21wdCh7XG4gIG5hbWU6ICdpbXByb3ZlUHJvbXB0JyxcbiAgaW5wdXQ6IHtzY2hlbWE6IEltcHJvdmVQcm9tcHRJbnB1dFNjaGVtYX0sXG4gIG91dHB1dDoge3NjaGVtYTogSW1wcm92ZVByb21wdE91dHB1dFNjaGVtYX0sXG4gIHByb21wdDogYFlvdSBhcmUgYW4gZXhwZXJ0IHByb21wdCBlbmdpbmVlci4gWW91ciB0YXNrIGlzIHRvIHRha2UgYSB1c2VyJ3MgcHJvbXB0IGFuZCBpbXByb3ZlIGl0LlxuXG4qKkluc3RydWN0aW9uczoqKlxuXG4xLiAgKipDb3JyZWN0IFNwZWxsaW5nIGFuZCBHcmFtbWFyOioqIEZpcnN0LCBmaXggYW55IHNwZWxsaW5nIG1pc3Rha2VzIG9yIGdyYW1tYXRpY2FsIGVycm9ycyBpbiB0aGUgb3JpZ2luYWwgcHJvbXB0LlxuMi4gICoqRW5oYW5jZSBhbmQgQWRkIERldGFpbDoqKiBFeHBhbmQgdXBvbiB0aGUgdXNlcidzIGNvcmUgaWRlYS4gQWRkIGRlc2NyaXB0aXZlIGRldGFpbHMsIGNvbnRleHQsIGFuZCBzcGVjaWZpYyBpbnN0cnVjdGlvbnMgdG8gbWFrZSB0aGUgcHJvbXB0IG1vcmUgZWZmZWN0aXZlIGZvciBhbiBBSSBtb2RlbC4gVGhpbmsgYWJvdXQgd2hhdCBpbmZvcm1hdGlvbiB3b3VsZCBoZWxwIHRoZSBBSSBnZW5lcmF0ZSBhIGhpZ2hlciBxdWFsaXR5LCBtb3JlIHJlbGV2YW50LCBhbmQgbW9yZSBjb21wcmVoZW5zaXZlIHJlc3BvbnNlLlxuMy4gICoqTWFpbnRhaW4gdGhlIE9yaWdpbmFsIEludGVudDoqKiBEbyBub3QgY2hhbmdlIHRoZSBmdW5kYW1lbnRhbCBnb2FsIG9mIHRoZSB1c2VyJ3MgcHJvbXB0LiBZb3VyIGltcHJvdmVkIHByb21wdCBzaG91bGQgYmUgYSBiZXR0ZXIgdmVyc2lvbiBvZiB0aGUgb3JpZ2luYWwsIG5vdCBhIGNvbXBsZXRlbHkgZGlmZmVyZW50IHJlcXVlc3QuXG5cbioqRXhhbXBsZSAxOioqXG4qICAgKipPcmlnaW5hbCBQcm9tcHQ6KiogXCJtYWtlIGEgbG9nbyBmb3IgbXkgYXBwIHNjYWlhcHBcIlxuKiAgICoqSW1wcm92ZWQgUHJvbXB0OioqIFwiQ3JlYXRlIGEgcHJvZmVzc2lvbmFsIGFuZCBtaW5pbWFsaXN0IHZlY3RvciBsb2dvIGZvciBhIG5ldyBhcHBsaWNhdGlvbiBjYWxsZWQgJ1NDQUlBUFAnLiBUaGUgZGVzaWduIHNob3VsZCBiZSBtb2Rlcm4sIGNsZWFuLCBhbmQgZWFzaWx5IHJlY29nbml6YWJsZS4gVXNlIGEgc29waGlzdGljYXRlZCBjb2xvciBwYWxldHRlLCBwZXJoYXBzIGluY29ycG9yYXRpbmcgc2hhZGVzIG9mIGJsdWUgYW5kIHB1cnBsZSB0byBjb252ZXkgdGVjaG5vbG9neSBhbmQgaW50ZWxsaWdlbmNlLiBUaGUgbG9nbyBzaG91bGQgYmUgc3VpdGFibGUgZm9yIHVzZSBvbiBhIHdlYnNpdGUsIG1vYmlsZSBhcHAgaWNvbiwgYW5kIG90aGVyIGJyYW5kaW5nIG1hdGVyaWFscy5cIlxuXG4qKkV4YW1wbGUgMjoqKlxuKiAgICoqT3JpZ2luYWwgUHJvbXB0OioqIFwiZXhwbGFpbiBob3cgYmxhY2sgaG9sZXMgd29ya1wiXG4qICAgKipJbXByb3ZlZCBQcm9tcHQ6KiogXCJQcm92aWRlIGEgZGV0YWlsZWQgYW5kIGNvbXByZWhlbnNpdmUgZXhwbGFuYXRpb24gb2YgYmxhY2sgaG9sZXMgc3VpdGFibGUgZm9yIGEgaGlnaCBzY2hvb2wgc3R1ZGVudC4gQ292ZXIgdGhlIGZvbGxvd2luZyB0b3BpY3M6IHdoYXQgYmxhY2sgaG9sZXMgYXJlLCBob3cgdGhleSBhcmUgZm9ybWVkIGZyb20gc3RhcnMsIHRoZSBjb25jZXB0IG9mIGFuIGV2ZW50IGhvcml6b24gYW5kIHNpbmd1bGFyaXR5LCBhbmQgdGhlIGVmZmVjdHMgb2YgdGhlaXIgaW1tZW5zZSBncmF2aXR5IG9uIHNwYWNldGltZSBhbmQgbmVhcmJ5IG9iamVjdHMuIFVzZSBhbmFsb2dpZXMgd2hlcmUgcG9zc2libGUgdG8gbWFrZSB0aGUgY29uY2VwdHMgZWFzaWVyIHRvIHVuZGVyc3RhbmQuXCJcblxuKipPcmlnaW5hbCB1c2VyIHByb21wdCB0byBpbXByb3ZlOioqXG5cInt7e3Byb21wdH19fVwiXG5gLFxufSk7XG5cbmNvbnN0IGltcHJvdmVQcm9tcHRGbG93ID0gYWkuZGVmaW5lRmxvdyhcbiAge1xuICAgIG5hbWU6ICdpbXByb3ZlUHJvbXB0RmxvdycsXG4gICAgaW5wdXRTY2hlbWE6IEltcHJvdmVQcm9tcHRJbnB1dFNjaGVtYSxcbiAgICBvdXRwdXRTY2hlbWE6IEltcHJvdmVQcm9tcHRPdXRwdXRTY2hlbWEsXG4gIH0sXG4gIGFzeW5jIGlucHV0ID0+IHtcbiAgICBjb25zdCB7b3V0cHV0fSA9IGF3YWl0IGltcHJvdmVQcm9tcHRHZW5raXQoaW5wdXQpO1xuICAgIHJldHVybiBvdXRwdXQhO1xuICB9XG4pOyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiMFNBd0JzQiJ9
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$63866e__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:63866e [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$a4b40a__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:a4b40a [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$5584ad__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/src/ai/flows/data:5584ad [app-client] (ecmascript) <text/javascript>");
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
            const assistantResponse = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$63866e__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["aiChatbotAssistant"])({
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
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$5584ad__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["improvePrompt"])({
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
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$a4b40a__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["textToSpeech"])({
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
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$ai$2f$flows$2f$data$3a$5584ad__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["improvePrompt"])({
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

//# sourceMappingURL=src_31ac15e9._.js.map