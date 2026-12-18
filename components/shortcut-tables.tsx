// The keyboard shortcuts page, generated at build time from the installed @devella/core: the
// same list the editor's own Keyboard shortcuts dialog shows, so the docs never name a key the
// editor does not have. Keys are written per platform (Ctrl/Shift on Windows and Linux, ⌘/⇧ on a
// Mac), so the page shows both in tabs.
import { createTranslator, type ShortcutGroup, shortcutGroups } from '@devella/core';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';

const platforms = [
  { name: 'Windows and Linux', mac: false },
  { name: 'Mac', mac: true },
] as const;

function Keys({ keys }: { keys: string }) {
  // A key never appears twice in one combination, so it can be its own React key.
  const parts = keys.split(' + ');
  return (
    <span className="whitespace-nowrap">
      {parts.map((key) => (
        <span key={key}>
          {key !== parts[0] && ' + '}
          <kbd>{key}</kbd>
        </span>
      ))}
    </span>
  );
}

function Groups({ groups }: { groups: ShortcutGroup[] }) {
  return groups.map((group) => (
    <section key={group.title}>
      <h3>{group.title}</h3>
      <table>
        <thead>
          <tr>
            <th scope="col">Keys</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {group.rows.map((row) => (
            <tr key={`${row.keys}-${row.label}`}>
              <td>
                <Keys keys={row.keys} />
              </td>
              <td>{row.label}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  ));
}

export function ShortcutTables() {
  const t = createTranslator();
  return (
    <Tabs items={platforms.map((platform) => platform.name)}>
      {platforms.map((platform) => (
        <Tab key={platform.name} value={platform.name}>
          <Groups groups={shortcutGroups(t, platform.mac)} />
        </Tab>
      ))}
    </Tabs>
  );
}
