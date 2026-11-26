/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（儿童侵袭性成熟 B 细胞淋巴瘤 · 小童淋宝 PedBcellPal · NCCN #65）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（pediatric-b-cell-main）。
 * `API_PREFIX` 必须为包名 slug（pediatric-b-cell-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'pediatric-b-cell-main'
export const PACKAGE_NAME = '@xyb-community/pediatric-b-cell-workbench'
export const API_PREFIX = 'pediatric-b-cell'
export const HOME_DIR = 'pediatric-b-cell'
export const DB_FILE = 'pediatric_b_cell_workbench.sqlite'
export const UI_ENTRY = 'index.html'
export const DEV_PORT = 7862
