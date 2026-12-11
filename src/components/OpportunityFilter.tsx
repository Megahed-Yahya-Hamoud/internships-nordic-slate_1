import { IconFilter } from "@tabler/icons-react";
import { useEffect, useId, useState } from "react";
import { useAsyncResource } from "@/hooks/useAsyncResource";
import { getCategories, getFrameworks } from "@/services/taxonomyService";
import { OpportunityFilters } from "@/types/models";

type OpportunityFilterProps = {
  initialFilters?: OpportunityFilters;
  onApply: (filters: OpportunityFilters) => void;
};

export default function OpportunityFilter({
  initialFilters,
  onApply,
}: OpportunityFilterProps) {
  const [values, setValues] = useState<OpportunityFilters>({
    q: initialFilters?.q || "",
    country: initialFilters?.country || "",
    salary_gte: initialFilters?.salary_gte || "",
    category: initialFilters?.category || "",
  });

  useEffect(() => {
    setValues({
      q: initialFilters?.q || "",
      country: initialFilters?.country || "",
      salary_gte: initialFilters?.salary_gte || "",
      category: initialFilters?.category || "",
    });
  }, [initialFilters]);

  const frameworkListId = useId();
  const categoryListId = useId();
  const { data: frameworks } = useAsyncResource(getFrameworks, []);
  const { data: categories } = useAsyncResource(getCategories, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onApply(values);
  }

  function handleReset() {
    const empty: OpportunityFilters = { q: "", country: "", salary_gte: "", category: "" };
    setValues(empty);
    onApply(empty);
  }

  return (
    <aside
      className="ns-card"
      aria-label="Filter opportunities"
      style={{ position: "sticky", top: 84 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
        <IconFilter size={18} style={{ color: "var(--ns-primary)" }} />
        <h3 style={{ margin: 0, fontSize: 16 }}>Filters</h3>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="ns-field">
          <label className="ns-label" htmlFor={`${frameworkListId}-q`}>
            Role / Keyword
          </label>
          <input
            id={`${frameworkListId}-q`}
            className="ns-input"
            name="q"
            value={values.q || ""}
            onChange={handleChange}
            list={frameworkListId}
            placeholder="e.g. Flutter, Front-end"
          />
          <datalist id={frameworkListId}>
            {(frameworks ?? []).map(fw => (
              <option key={fw} value={fw} />
            ))}
          </datalist>
        </div>

        <div className="ns-field">
          <label className="ns-label" htmlFor={`${frameworkListId}-country`}>
            Location
          </label>
          <input
            id={`${frameworkListId}-country`}
            className="ns-input"
            name="country"
            value={values.country || ""}
            onChange={handleChange}
            placeholder="e.g. Egypt, India, Germany"
          />
        </div>

        <div className="ns-field">
          <label className="ns-label" htmlFor={`${frameworkListId}-salary`}>
            Minimum Salary ($/mo)
          </label>
          <input
            id={`${frameworkListId}-salary`}
            className="ns-input"
            name="salary_gte"
            type="number"
            min={0}
            value={values.salary_gte || ""}
            onChange={handleChange}
            placeholder="e.g. 5000"
          />
        </div>

        <div className="ns-field">
          <label className="ns-label" htmlFor={`${frameworkListId}-category`}>
            Category
          </label>
          <input
            id={`${frameworkListId}-category`}
            className="ns-input"
            name="category"
            value={values.category || ""}
            onChange={handleChange}
            list={categoryListId}
            placeholder="e.g. Big brands, Design"
          />
          <datalist id={categoryListId}>
            {(categories ?? []).map(c => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
          <button
            type="button"
            className="ns-btn ns-btn-ghost"
            onClick={handleReset}
            style={{ flex: 1 }}>
            Reset
          </button>
          <button
            type="submit"
            className="ns-btn ns-btn-primary"
            style={{ flex: 1 }}>
            Apply
          </button>
        </div>
      </form>
    </aside>
  );
}
