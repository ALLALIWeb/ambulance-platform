export const DRIVER_PHOTOS = ["cin_recto", "cin_verso", "permis_recto", "permis_verso"] as const;
export type DriverPhoto = (typeof DRIVER_PHOTOS)[number];
export type DriverPhotoColumn = `${DriverPhoto}_path`;
export const photoColumn = (k: DriverPhoto): DriverPhotoColumn => `${k}_path`;

/** Dossier d'un chauffeur dans le bucket privé. Tout chemin lu en base doit commencer par là. */
export const driverFolder = (companyId: string, driverId: string) => `${companyId}/drivers/${driverId}/`;
