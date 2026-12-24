export interface Explore3DConfig {
  /** Page that holds the 3D viewer. It is shown in an iframe so its code only loads when someone opens it. */
  src: string;
  /** Picture shown before the viewer is opened. */
  poster: string;
  title: string;
}

const LUJO: Explore3DConfig = {
  src: '/explore/lujo/index.html',
  poster: '/explore/lujo/img/full/ext_front_day.jpg',
  title: 'Lujo by Owkaz',
};

const BY_ID: Record<string, Explore3DConfig> = {
  'dda976a6-54d5-4ce0-b81a-eb9a3f3a3089': LUJO,
};

/** The projects that have a 3D viewer. Matched by id, or by name if the project is ever re-created. */
export const getExplore3D = (project: { id: string; name: string }): Explore3DConfig | undefined =>
  BY_ID[project.id] ?? (/^lujo by owkaz$/i.test(project.name.trim()) ? LUJO : undefined);
