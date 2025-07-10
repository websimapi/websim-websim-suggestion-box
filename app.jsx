import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { WebsimSocket, useQuery } from "@websim/use-query";
import { format } from "timeago.js";
const room = new WebsimSocket();
const SUGGESTIONS_COLLECTION = "suggestions_v1";
function SuggestionForm() {
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await room.collection(SUGGESTIONS_COLLECTION).create({ text });
      setText("");
    } catch (error) {
      console.error("Failed to submit suggestion:", error);
      alert("There was an error submitting your suggestion. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return /* @__PURE__ */ jsxDEV("form", { onSubmit: handleSubmit, className: "mb-8", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-white rounded-lg shadow-md p-4 flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxDEV(
      "textarea",
      {
        value: text,
        onChange: (e) => setText(e.target.value),
        placeholder: "What's your suggestion for Websim?",
        className: "w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200",
        rows: "3",
        required: true
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 32,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "submit",
        disabled: isSubmitting || !text.trim(),
        className: "self-end bg-blue-600 text-white font-bold py-2 px-6 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition duration-200",
        children: isSubmitting ? "Submitting..." : "Submit"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 40,
        columnNumber: 9
      },
      this
    )
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 31,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 30,
    columnNumber: 5
  }, this);
}
function SuggestionItem({ suggestion, currentUserId }) {
  const isOwner = suggestion.user_id === currentUserId;
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this suggestion?")) {
      try {
        await room.collection(SUGGESTIONS_COLLECTION).delete(suggestion.id);
      } catch (error) {
        console.error("Failed to delete suggestion:", error);
        alert("There was an error deleting your suggestion.");
      }
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "bg-white rounded-lg shadow-md p-5 flex gap-4 relative animate-fade-in", children: [
    /* @__PURE__ */ jsxDEV("img", { src: `https://images.websim.com/avatar/${suggestion.username}`, alt: suggestion.username, className: "w-12 h-12 rounded-full flex-shrink-0" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 68,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex-grow", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-baseline gap-2", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-slate-800", children: suggestion.username }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 71,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-500", title: new Date(suggestion.created_at).toLocaleString(), children: format(suggestion.created_at) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 72,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 70,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-slate-700 mt-1", children: suggestion.text }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 76,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 69,
      columnNumber: 7
    }, this),
    isOwner && /* @__PURE__ */ jsxDEV(
      "button",
      {
        onClick: handleDelete,
        className: "absolute top-2 right-2 text-slate-400 hover:text-red-500 transition-colors",
        title: "Delete suggestion",
        children: /* @__PURE__ */ jsxDEV("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-5 w-5", viewBox: "0 0 20 20", fill: "currentColor", children: /* @__PURE__ */ jsxDEV("path", { fillRule: "evenodd", d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z", clipRule: "evenodd" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 85,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 84,
          columnNumber: 11
        }, this)
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 79,
        columnNumber: 9
      },
      this
    )
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 67,
    columnNumber: 5
  }, this);
}
function App() {
  const [currentUserId, setCurrentUserId] = useState(null);
  const { data: suggestions, loading } = useQuery(room.query(`
    SELECT s.id, s.text, s.created_at, s.user_id, u.username 
    FROM public.${SUGGESTIONS_COLLECTION} s
    JOIN public.user u ON s.user_id = u.id
    ORDER BY s.created_at DESC
  `));
  useEffect(() => {
    window.websim.getCurrentUser().then((user) => {
      if (user) {
        setCurrentUserId(user.id);
      }
    });
  }, []);
  return /* @__PURE__ */ jsxDEV("div", { className: "min-h-screen bg-slate-100 py-8 px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxDEV("div", { className: "max-w-3xl mx-auto", children: [
    /* @__PURE__ */ jsxDEV("header", { className: "text-center mb-8", children: [
      /* @__PURE__ */ jsxDEV("h1", { className: "text-4xl font-extrabold text-slate-800 tracking-tight", children: "Websim Suggestion Box" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 115,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "mt-2 text-lg text-slate-600", children: "Have an idea? Share it with the community!" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 116,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 114,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("main", { children: [
      /* @__PURE__ */ jsxDEV(SuggestionForm, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 120,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
        loading && !suggestions?.length && /* @__PURE__ */ jsxDEV("div", { className: "text-center py-8 text-slate-500", children: "Loading suggestions..." }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 123,
          columnNumber: 49
        }, this),
        !loading && !suggestions?.length && /* @__PURE__ */ jsxDEV("div", { className: "text-center py-8 text-slate-500 bg-white rounded-lg shadow-md", children: [
          /* @__PURE__ */ jsxDEV("p", { className: "font-semibold", children: "No suggestions yet." }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 127,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("p", { children: "Be the first to share an idea!" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 128,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 126,
          columnNumber: 15
        }, this),
        suggestions?.map((suggestion) => /* @__PURE__ */ jsxDEV(SuggestionItem, { suggestion, currentUserId }, suggestion.id, false, {
          fileName: "<stdin>",
          lineNumber: 133,
          columnNumber: 15
        }, this))
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 122,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 119,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 113,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 112,
    columnNumber: 5
  }, this);
}
const root = createRoot(document.getElementById("root"));
root.render(/* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 143,
  columnNumber: 13
}));
