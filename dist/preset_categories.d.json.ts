/**
 * An ordered grouping of presets
 */
export interface PresetCategory {
  /**
   * The title of this category in US English
   */
  name: string
  /**
   * Name of the icon that represents this category, or a reference `{presets/<preset-id>}`.
   */
  icon: string
  /**
   * The IDs of the presets in this category
   *
   * @minItems 1
   */
  members: string[]
}


export interface PresetCategories {
  [id: string]: PresetCategory
}
declare const json: PresetCategories;
export default json;
