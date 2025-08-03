<script setup>
import { ref, markRaw, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  HomeFilled,
  User,
  ShoppingBag,
  Setting,
  Document,
  List,
  Key,
  Notebook,
} from '@element-plus/icons-vue'

const router = useRouter()

const HomeIcon = markRaw(HomeFilled)
const UserIcon = markRaw(User)
const ShoppingIcon = markRaw(ShoppingBag)
const SettingIcon = markRaw(Setting)
const DocumentIcon = markRaw(Document)
const ListIcon = markRaw(List)
const KeyIcon = markRaw(Key)
const NoteIcon = markRaw(Notebook)

/**
 * 菜单项结构：
 * {
 *   index: String,
 *   title: String,
 *   icon: Component,
 *   path: String,
 *   disabled: Boolean,
 *   children: [
 *     {
 *       index: String,
 *       title: String,
 *       icon: Component,
 *       path: String
 *     }
 *   ]
 * }
 */
const menuItems = ref([
  {
    index: 'home',
    title: '主页',
    icon: HomeIcon,
    path: '/'
  },
  {
    index: 'users',
    title: '用户管理',
    icon: UserIcon,
    path: '/users',
    children: [
      {
        index: 'users-list',
        title: '用户列表',
        icon: ListIcon,
        path: '/users/list'
      },
      {
        index: 'roles',
        title: '角色管理',
        icon: KeyIcon,
        path: '/users/roles'
      },
      {
        index: 'permissions',
        title: '权限配置',
        icon: KeyIcon,
        path: '/users/permissions'
      },
      {
        index: 'audit',
        title: '审计日志',
        icon: NoteIcon,
        path: '/users/audit'
      }
    ]
  },
  {
    index: 'products',
    title: '产品管理',
    icon: ShoppingIcon,
    path: '/products'
  },
  {
    index: 'settings',
    title: '系统设置',
    icon: SettingIcon,
    path: '/settings'
  },
  {
    index: 'about',
    title: '关于',
    icon: DocumentIcon,
    path: '/about',
  }
])

const props = defineProps({
  pageInfo: {
    type: Object,
    required: true,
    default: () => ({
      path: '/',
      title: '主页',
      type: 'home'
    })
  }
})

const active = computed(() => {
  const findActiveIndex = (items, targetPath) => {
    for (const item of items) {
      if (item.path === targetPath) {
        return item.index
      }
      if (item.children) {
        for (const child of item.children) {
          if (child.path === targetPath) {
            return child.index
          }
        }
      }
    }
    return 'home'
  }

  return findActiveIndex(menuItems.value, props.pageInfo.path)
})

const jump = (index) => {
  const findMenuItem = (items, targetIndex) => {
    for (const item of items) {
      if (item.index === targetIndex) {
        return item
      }
      if (item.children) {
        const found = findMenuItem(item.children, targetIndex)
        if (found) return found
      }
    }
    return null
  }

  const menuItem = findMenuItem(menuItems.value, index)

  if (menuItem && menuItem.path && !menuItem.disabled) {
    router.push(menuItem.path)
  }
}

const isCollapse = ref(true)

function toggleCollapse() {
  isCollapse.value = !isCollapse.value
}
</script>

<template>
  <el-scrollbar>
    <el-tooltip
      class="box-item"
      effect="light"
      content="单击以展开/折叠侧边栏"
      placement="right"
    >
    <div class="collapse-button" @click="toggleCollapse()">
      <el-icon><Menu /></el-icon>
    </div>
    </el-tooltip>
    <el-menu
      :default-active="active"
      class="el-menu-vertical-demo"
      :collapse="isCollapse"
      @select="jump"
    >
      <template v-for="item in menuItems" :key="item.index">
        <el-sub-menu
          v-if="item.children"
          :index="item.index"
          :disabled="item.disabled"
        >
          <template #title>
            <el-icon><component :is="item.icon" /></el-icon>
            <span>{{ item.title }}</span>
          </template>
          <el-menu-item-group>
            <el-menu-item
              v-for="child in item.children"
              :key="child.index"
              :index="child.index"
            >
              <el-icon><component :is="child.icon" /></el-icon>
              <span>{{ child.title }}</span>
            </el-menu-item>
          </el-menu-item-group>
        </el-sub-menu>

        <el-menu-item
          v-else
          :index="item.index"
          :disabled="item.disabled"
        >
          <el-icon><component :is="item.icon" /></el-icon>
          <template #title>{{ item.title }}</template>
        </el-menu-item>
      </template>
    </el-menu>
  </el-scrollbar>
</template>

<style scoped>
.collapse-button {
  position: absolute;
  bottom: 20px;
  right: 10px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: rgba(138, 149, 164, 0.55);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 10;
  transition: all 0.3s ease;
}

.collapse-button:hover {
  transform: scale(1.1);
  background-color: #337ecc;
}

.el-popper.is-dark, .el-popper.is-dark>.el-popper__arrow:before {
  background: var(--el-text-color-primary);
  border: 1px solid var(--el-text-color-primary);
}
.el-menu {
  background-color: unset;
  border-right-color: rgba(127, 185, 248, 0.38);
}

.el-menu-item.is-active {
  background: linear-gradient(90deg, rgba(64, 158, 255, 0.15), transparent);
  color: #409EFF !important;
  border-left: 3px solid #409EFF;
}

.el-menu-item:hover, .el-sub-menu__title:hover {
  background-color: rgba(64, 158, 255, 0.1) !important;
}

.el-sub-menu .el-menu {
  background-color: rgba(240, 245, 255, 0.3) !important;
}

.el-icon {
  color: #409EFF !important;
}
</style>
