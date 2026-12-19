import api from '../generated/api.json';

interface ApiProp {
  name: string;
  description: string;
  required: boolean;
  type: string;
  defaultValue: string | null;
}

interface ApiEntry {
  description: string;
  props: ApiProp[];
}

const API = api as Record<string, ApiEntry>;

export interface PropsTableProps {
  /** Component name as it appears in generated/api.json. */
  component: string;
  /** Optional note rendered under the table, e.g. about inherited native attributes. */
  note?: string;
}

/**
 * Renders the props of a component from generated/api.json. The JSON is produced
 * from the TypeScript sources by scripts/extract-api.mjs, so this table cannot
 * drift from the implementation.
 */
export function PropsTable({ component, note }: PropsTableProps) {
  const entry = API[component];
  if (!entry) return null;

  return (
    <div className="props">
      <div className="props__scroll" tabIndex={0} role="region" aria-label={`${component} props`}>
        <table className="props__table">
          <thead>
            <tr>
              <th scope="col">Prop</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
              <th scope="col">Description</th>
            </tr>
          </thead>
          <tbody>
            {entry.props.map((prop) => (
              <tr key={prop.name}>
                <td className="props__cell-name">
                  <code className="props__name">{prop.name}</code>
                  {prop.required ? <span className="props__required">required</span> : null}
                </td>
                <td>
                  <code className="props__type">{prop.type}</code>
                </td>
                <td>
                  {prop.defaultValue !== null ? (
                    <code className="props__default">{prop.defaultValue}</code>
                  ) : (
                    <span className="props__none">—</span>
                  )}
                </td>
                <td className="props__cell-desc">{prop.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note ? <p className="props__note">{note}</p> : null}
    </div>
  );
}
