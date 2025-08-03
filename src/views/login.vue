<template>
  <div class="login-container">
    <el-card class="login-card">
      <div class="logo-container">
        <h2 class="title">登录</h2>
      </div>

      <el-form @submit.prevent="login">
        <el-form-item>
          <el-input
            v-model="password"
            type="password"
            placeholder="请输入密码"
            size="large"
            @keyup.enter="login"
          >
            <template #prefix>
              <i class="el-icon-lock"></i>
            </template>
          </el-input>
        </el-form-item>

        <el-button
          type="primary"
          size="large"
          @click="login"
          :loading="loading"
          class="login-btn"
        >
          验证进入
        </el-button>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import sha256 from 'crypto-js/sha256';
import { ElMessage } from 'element-plus';
import SiteConfig from '@/config/index.js'

export default {
  setup() {
    const password = ref('');
    const loading = ref(false);
    const router = useRouter();

    if (localStorage.getItem('auth') === 'true') {
      ElMessage.success('已登录')
      return router.push('/')
    }

    const login = async () => {
      if (!password.value) {
        return ElMessage.error('请输入密码');
      }

      try {
        loading.value = true;

        const hashedPassword = sha256(password.value).toString();

        // 调用后端验证API
        const response = await fetch(SiteConfig.api, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'pwd_verify', hash: hashedPassword })
        });

        if (response.ok) {
          localStorage.setItem('auth', 'true');
          ElMessage.success('验证成功');
          setTimeout(() => router.push('/'), 800);
        } else {
          ElMessage.error('密码错误，请重新输入');
        }
      } catch (err) {
        console.error(err);
        ElMessage.error('验证失败，请稍后再试');
      } finally {
        loading.value = false;
      }
    };

    return { password, loading, login };
  }
};
</script>

<style scoped>
.login-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: 20px;
}

.login-card {
  backdrop-filter: blur(8px);
  width: 100%;
  max-width: 420px;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(121, 187, 255, 0.2);
  border: none;
}

.logo-container {
  text-align: center;
  margin-bottom: 30px;
}

.login-btn {
  width: 100%;
  background-color: rgb(121, 187, 255);
  border-color: rgb(121, 187, 255);
  font-size: 16px;
  letter-spacing: 1px;
  transition: all 0.3s;
}

.login-btn:hover {
  background-color: rgb(100, 170, 240);
  border-color: rgb(100, 170, 240);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(121, 187, 255, 0.4);
}

.error-message {
  margin-top: 15px;
  text-align: center;
  color: #f56c6c;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

:deep(.el-input__inner) {
  border-radius: 8px;
  height: 48px;
}

:deep(.el-card__body) {
  padding: 40px;
}
</style>
