import { useState, useEffect, useRef, useMemo } from "react";
import { ALL_JUMP_ITEMS, routeToHref, handleSpaClick } from "../catalog";

function foldText(str) {
  return (str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function CommandPalette({ onNavigate }) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const itemRefs = useRef([]);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const openModal = () => {
    const dlg = dialogRef.current;
    if (!dlg || dlg.open) return;
    setQuery("");
    setActiveIndex(0);
    dlg.showModal();
    window.setTimeout(() => inputRef.current?.focus(), 20);
  };

  const closeModal = () => {
    const dlg = dialogRef.current;
    if (dlg && dlg.open) dlg.close();
  };

  useEffect(() => {
    const onOpenEvent = () => openModal();
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const dlg = dialogRef.current;
        if (dlg?.open) closeModal();
        else openModal();
      }
    };
    window.addEventListener("open-cmdk", onOpenEvent);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("open-cmdk", onOpenEvent);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = foldText(query.trim());
    if (!q) return ALL_JUMP_ITEMS;
    return ALL_JUMP_ITEMS.filter(
      (it) =>
        foldText(it.label).includes(q) ||
        foldText(it.kind).includes(q) ||
        foldText(it.group).includes(q) ||
        foldText(it.route).includes(q) ||
        foldText(it.searchExtra).includes(q)
    );
  }, [query]);

  const safeActive = filtered.length === 0 ? -1 : Math.min(activeIndex, filtered.length - 1);

  const activateItem = (item) => {
    if (!item) return;
    closeModal();
    if (item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else {
      onNavigate(item.route === "home" ? "" : item.route);
    }
  };

  const onInputKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
      return;
    }
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (safeActive + 1) % filtered.length;
      setActiveIndex(next);
      itemRefs.current[next]?.scrollIntoView({ block: "nearest" });
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (safeActive - 1 + filtered.length) % filtered.length;
      setActiveIndex(prev);
      itemRefs.current[prev]?.scrollIntoView({ block: "nearest" });
      return;
    }
    if (e.key === "Enter" && safeActive >= 0) {
      e.preventDefault();
      activateItem(filtered[safeActive]);
    }
  };

  // Build grouped display preserving flat index for ArrowUp/ArrowDown
  const grouped = useMemo(() => {
    const groups = [];
    let currentGroup = null;
    filtered.forEach((item, flatIdx) => {
      if (!currentGroup || currentGroup.name !== item.group) {
        currentGroup = { name: item.group, entries: [] };
        groups.push(currentGroup);
      }
      currentGroup.entries.push({ item, flatIdx });
    });
    return groups;
  }, [filtered]);

  return (
    <dialog
      ref={dialogRef}
      className="cmdk-dialog sq-xl"
      aria-label="Quick navigation index"
      onKeyDown={(e) => {
        if (!((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
          e.stopPropagation();
        }
      }}
      onKeyUp={(e) => e.stopPropagation()}
      onClick={(e) => {
        if (e.target === dialogRef.current) closeModal();
      }}
    >
      <div className="cmdk-head">
        <strong style={{ fontSize: 15 }}>Jump anywhere on alsharma.com</strong>
        <button
          type="button"
          onClick={closeModal}
          className="dock-util-btn pill"
          aria-label="Close navigation index"
        >
          Esc
        </button>
      </div>
      <input
        ref={inputRef}
        type="search"
        role="combobox"
        aria-expanded="true"
        aria-controls="cmdk-results-listbox"
        aria-autocomplete="list"
        aria-activedescendant={
          safeActive >= 0 ? `cmdk-opt-${filtered[safeActive].id}` : undefined
        }
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActiveIndex(0);
        }}
        onKeyDown={onInputKeyDown}
        placeholder="Search 5 pages, 10 products, 3 films, or all 20 essays..."
        aria-label="Filter destinations"
        className="cmdk-input sq-sm"
      />
      <div className="sr-only" role="status" aria-live="polite">
        {filtered.length === 0
          ? "No matching destinations"
          : `${filtered.length} destinations available`}
      </div>
      <div id="cmdk-results-listbox" role="listbox" aria-label="Destinations" className="cmdk-list">
        {filtered.length === 0 ? (
          <p style={{ padding: "14px 6px", fontSize: 14, color: "var(--muted)" }}>
            No matching destination found.
          </p>
        ) : (
          grouped.map((grp) => (
            <div key={grp.name} className="cmdk-group">
              <div className="cmdk-group-label" aria-hidden="true">
                {grp.name}
              </div>
              {grp.entries.map(({ item, flatIdx }) => {
                const isActive = flatIdx === safeActive;
                if (item.href) {
                  return (
                    <a
                      key={item.id}
                      id={`cmdk-opt-${item.id}`}
                      ref={(el) => {
                        itemRefs.current[flatIdx] = el;
                      }}
                      role="option"
                      aria-selected={isActive}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setActiveIndex(flatIdx)}
                      onClick={() => closeModal()}
                      className={`cmdk-item sq-sm${isActive ? " is-active" : ""}`}
                    >
                      <span>{item.label}</span>
                      <span className="cmdk-kind">{item.kind} &#8599;</span>
                    </a>
                  );
                }
                const targetHref = routeToHref(item.route);
                return (
                  <a
                    key={item.id}
                    id={`cmdk-opt-${item.id}`}
                    ref={(el) => {
                      itemRefs.current[flatIdx] = el;
                    }}
                    role="option"
                    aria-selected={isActive}
                    href={targetHref}
                    onMouseEnter={() => setActiveIndex(flatIdx)}
                    onClick={(e) => {
                      handleSpaClick(e, onNavigate, item.route === "home" ? "" : item.route);
                      closeModal();
                    }}
                    className={`cmdk-item sq-sm${isActive ? " is-active" : ""}`}
                  >
                    <span>{item.label}</span>
                    <span className="cmdk-kind">{item.kind}</span>
                  </a>
                );
              })}
            </div>
          ))
        )}
      </div>
    </dialog>
  );
}
