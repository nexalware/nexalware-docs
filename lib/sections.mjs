/**
 * The docs sections people can see, first one being where the docs open.
 * To bring Devices and Cloud back: ['devices', 'agentos', 'cloud'].
 * @type {string[]}
 */
export const shownSections = ['agentos'];

/**
 * Whether a docs file belongs to a section that is shown; files outside any section always are.
 * @param {string} path
 */
export function isShown(path) {
  const [section, ...rest] = path.split('/');
  return rest.length === 0 || shownSections.includes(section);
}
