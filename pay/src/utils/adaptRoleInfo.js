/**
 * 把 mob-game-role 的 result 转成页面用的 role 对象
 * RoleLoginPanel 依赖：role_id, role_name, role_level, server_name
 */
export function adaptRoleInfo(result = {}) {
  // 若接口把角色包在 result.user / result.role 里，改成 result.user 等
  const row = result;

  return {
    role_id: row.role_id ?? row.roleId ?? '',
    role_name: row.role_name ?? row.roleName ?? '',
    role_level: row.role_level ?? row.roleLevel ?? 0,
    player_id: row.player_id ?? row.playerId ?? '',
    server_id: row.server_id ?? row.serverId ?? '',
    server_name: row.server_name ?? row.serverName ?? '',
    sign: row.sign ?? '',
    avatar_url: row.avatar_url ?? row.avatarUrl ?? '',
  };
}
