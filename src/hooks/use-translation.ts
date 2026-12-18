import { useTranslation as useI18nNextTranslation } from "react-i18next";

/**
 * A wrapper around react-i18next's `useTranslation` hook with the plugin's
 * namespace pre-configured. CARE loads the plugin's locale files into the
 * namespace named by `frontend.name` in care.json.
 */
export const useTranslation = () => {
  return useI18nNextTranslation("care_excalidraw_fe");
};
