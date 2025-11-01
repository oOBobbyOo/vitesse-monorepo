# Vitesse Monorepo

```shell
# 在项目根目录初始化
pnpm --workspace-root init
```

## Changesets

```shell
# 在项目根目录下安装
pnpm add -Dw @changesets/cli

# 初始化生成 changesets 配置
pnpm changeset init

# 创建变更记录
pnpm changeset

# 更新版本号
pnpm changeset version

# 发布包
pnpm changeset publish
```

## LICENSE

[`MIT`](./LICENSE)
