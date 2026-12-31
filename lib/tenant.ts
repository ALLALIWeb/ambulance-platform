/**
 * Mode « application privée » : le même code déployé pour UNE société, avec sa propre base,
 * son nom et son logo. Aucun effet quand NEXT_PUBLIC_TENANT_MODE n'est pas « 1 » (ambulances.ma).
 * Variables lues au build : redéployer après modification.
 *
 *   NEXT_PUBLIC_TENANT_MODE=1                  active le mode privé
 *   NEXT_PUBLIC_TENANT_NAME="Ambulance X"      nom affiché (en-tête, onglet, application installée)
 *   NEXT_PUBLIC_TENANT_LOGO=/tenant/logo.png   logo (fichier dans public/ ou URL https), facultatif
 *   NEXT_PUBLIC_TENANT_SIGNUP=1                inscription ouverte (le temps de créer les comptes), sinon fermée
 */
export const TENANT_MODE = process.env.NEXT_PUBLIC_TENANT_MODE === "1";
export const TENANT_NAME = TENANT_MODE ? (process.env.NEXT_PUBLIC_TENANT_NAME || "").trim() : "";
export const TENANT_LOGO = TENANT_MODE ? (process.env.NEXT_PUBLIC_TENANT_LOGO || "").trim() : "";
/** Inscription publique possible ? Toujours vrai sur ambulances.ma. */
export const SIGNUP_OPEN = !TENANT_MODE || process.env.NEXT_PUBLIC_TENANT_SIGNUP === "1";

/**
 * Pages de l'annuaire public, fermées en mode privé (renvoi vers la connexion). L'accueil reste ouvert :
 * c'est la page du patient (carte des ambulances de la société, demande, suivi, avis).
 */
export function isDirectorySection(section: string | undefined) {
  return section === "ville" || section === "societe";
}
