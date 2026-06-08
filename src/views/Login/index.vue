<script setup lang="ts">
import { Iphone, Key, Lock, Message, User } from '@element-plus/icons-vue'
import type { FormInstance, FormRules } from 'element-plus'
import { computed, onBeforeUnmount, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import forgotImage from '@/assets/login/forger-password.png'
import loginImage from '@/assets/login/login.png'
import registerImage from '@/assets/login/regersiter.png'
import { useUserStore } from '@/stores/user'

type AuthMode = 'login' | 'register' | 'forgot'

interface LoginForm {
  username: string
  password: string
  captcha: string
}

interface RegisterForm {
  username: string
  phone: string
  code: string
  password: string
}

interface ForgotForm {
  username: string
  phone: string
  code: string
  password: string
  confirmPassword: string
}

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const formRef = ref<FormInstance>()
const loading = ref(false)
const mode = ref<AuthMode>('login')
const codeCountdown = ref(0)
let codeTimer: ReturnType<typeof window.setInterval> | undefined

const loginForm = reactive<LoginForm>({
  username: 'admin',
  password: '111111',
  captcha: '',
})

const registerForm = reactive<RegisterForm>({
  username: '',
  phone: '',
  code: '',
  password: '',
})

const forgotForm = reactive<ForgotForm>({
  username: '',
  phone: '',
  code: '',
  password: '',
  confirmPassword: '',
})

const loginRules: FormRules<LoginForm> = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  captcha: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
}

const registerRules: FormRules<RegisterForm> = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1\d{10}$/, message: '请输入正确的手机号', trigger: 'blur' },
  ],
  code: [{ required: true, message: '请输入手机验证码', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

const forgotRules: FormRules<ForgotForm> = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1\d{10}$/, message: '请输入正确的手机号', trigger: 'blur' },
  ],
  code: [{ required: true, message: '请输入手机验证码', trigger: 'blur' }],
  password: [{ required: true, message: '请输入新密码', trigger: 'blur' }],
  confirmPassword: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    {
      validator: (_rule, value, callback) => {
        if (value !== forgotForm.password) {
          callback(new Error('两次输入的密码不一致'))
          return
        }
        callback()
      },
      trigger: 'blur',
    },
  ],
}

const activeModel = computed(() => {
  if (mode.value === 'register') return registerForm
  if (mode.value === 'forgot') return forgotForm
  return loginForm
})

const activeRules = computed(() => {
  if (mode.value === 'register') return registerRules
  if (mode.value === 'forgot') return forgotRules
  return loginRules
})

const pageMeta = computed(() => {
  if (mode.value === 'register') {
    return {
      subtitle: 'vue admin 账号注册',
      image: registerImage,
      actionText: '注 册',
    }
  }

  if (mode.value === 'forgot') {
    return {
      subtitle: 'vue admin 忘记密码',
      image: forgotImage,
      actionText: '修改密码',
    }
  }

  return {
    subtitle: '欢迎来到 vue admin',
    image: loginImage,
    actionText: '登 录',
  }
})

async function handleLogin() {
  const valid = await formRef.value?.validate()
  if (!valid) return

  loading.value = true
  try {
    await userStore.login(loginForm.username, loginForm.password)
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    await router.push(redirect)
  } finally {
    loading.value = false
  }
}

async function handleRegister() {
  const valid = await formRef.value?.validate()
  if (!valid) return

  loading.value = true
  try {
    loginForm.username = registerForm.username
    loginForm.password = registerForm.password
    loginForm.captcha = 'ready'
    switchMode('login')
  } finally {
    loading.value = false
  }
}

async function handleForgotPassword() {
  const valid = await formRef.value?.validate()
  if (!valid) return

  loading.value = true
  try {
    loginForm.username = forgotForm.username
    loginForm.password = forgotForm.password
    loginForm.captcha = 'ready'
    switchMode('login')
  } finally {
    loading.value = false
  }
}

function switchMode(nextMode: AuthMode) {
  mode.value = nextMode
  formRef.value?.clearValidate()
}

function sendCode() {
  if (codeCountdown.value > 0) return

  codeCountdown.value = 60
  codeTimer = window.setInterval(() => {
    codeCountdown.value -= 1
    if (codeCountdown.value <= 0 && codeTimer) {
      window.clearInterval(codeTimer)
      codeTimer = undefined
    }
  }, 1000)
}

function submitCurrentMode() {
  if (mode.value === 'register') {
    handleRegister()
    return
  }

  if (mode.value === 'forgot') {
    handleForgotPassword()
    return
  }

  handleLogin()
}

onBeforeUnmount(() => {
  if (codeTimer) {
    window.clearInterval(codeTimer)
  }
})
</script>

<template>
  <div class="login-page">
    <Transition name="shell-switch" mode="out-in">
      <div :key="mode" class="login-shell">
        <section class="login-visual">
          <div class="login-visual-stage">
            <img class="login-visual-image" :src="pageMeta.image" :alt="pageMeta.subtitle" />
          </div>
        </section>

        <section class="login-panel">
          <div class="login-panel-head">
            <h1>hello !</h1>
            <p>{{ pageMeta.subtitle }}</p>
          </div>

          <el-form
            ref="formRef"
            :model="activeModel"
            :rules="activeRules"
            class="auth-form"
            size="large"
            @keyup.enter="submitCurrentMode"
          >
            <template v-if="mode === 'login'">
              <el-form-item prop="username">
                <el-input v-model="loginForm.username" :prefix-icon="User" placeholder="请输入用户名" />
              </el-form-item>

              <el-form-item prop="password">
                <el-input v-model="loginForm.password" :prefix-icon="Lock" placeholder="请输入密码" show-password type="password" />
              </el-form-item>

              <el-form-item prop="captcha">
                <div class="auth-inline">
                  <el-input v-model="loginForm.captcha" :prefix-icon="Key" placeholder="验证码（演示地址可不填）" />
                  <button class="captcha-box" type="button">7 b C n</button>
                </div>
              </el-form-item>
            </template>

            <template v-else-if="mode === 'register'">
              <el-form-item prop="username">
                <el-input v-model="registerForm.username" :prefix-icon="User" placeholder="请输入用户名" />
              </el-form-item>

              <el-form-item prop="phone">
                <el-input v-model="registerForm.phone" :prefix-icon="Iphone" maxlength="11" placeholder="请输入手机号" />
              </el-form-item>

              <el-form-item prop="code">
                <div class="auth-inline">
                  <el-input v-model="registerForm.code" :prefix-icon="Message" placeholder="请输入手机验证码" />
                  <button class="code-button" type="button" @click="sendCode">
                    {{ codeCountdown > 0 ? `${codeCountdown}s` : '获取验证码' }}
                  </button>
                </div>
              </el-form-item>

              <el-form-item prop="password">
                <el-input v-model="registerForm.password" :prefix-icon="Lock" placeholder="请输入密码" show-password type="password" />
              </el-form-item>
            </template>

            <template v-else>
              <el-form-item prop="username">
                <el-input v-model="forgotForm.username" :prefix-icon="User" placeholder="请输入用户名" />
              </el-form-item>

              <el-form-item prop="phone">
                <el-input v-model="forgotForm.phone" :prefix-icon="Iphone" maxlength="11" placeholder="请输入手机号" />
              </el-form-item>

              <el-form-item prop="code">
                <div class="auth-inline">
                  <el-input v-model="forgotForm.code" :prefix-icon="Message" placeholder="请输入手机验证码" />
                  <button class="code-button" type="button" @click="sendCode">
                    {{ codeCountdown > 0 ? `${codeCountdown}s` : '获取验证码' }}
                  </button>
                </div>
              </el-form-item>

              <el-form-item prop="password">
                <el-input v-model="forgotForm.password" :prefix-icon="Lock" placeholder="请输入新密码" show-password type="password" />
              </el-form-item>

              <el-form-item prop="confirmPassword">
                <el-input
                  v-model="forgotForm.confirmPassword"
                  :prefix-icon="Lock"
                  placeholder="请确认新密码"
                  show-password
                  type="password"
                />
              </el-form-item>
            </template>

            <el-button
              v-if="mode === 'login'"
              class="login-button"
              type="primary"
              :loading="loading"
              @click="handleLogin"
            >
              {{ pageMeta.actionText }}
            </el-button>

            <el-button
              v-else-if="mode === 'register'"
              class="login-button"
              type="primary"
              :loading="loading"
              @click="handleRegister"
            >
              {{ pageMeta.actionText }}
            </el-button>

            <el-button v-else class="login-button" type="primary" :loading="loading" @click="handleForgotPassword">
              {{ pageMeta.actionText }}
            </el-button>
          </el-form>

          <div class="auth-actions">
            <button v-if="mode !== 'login'" class="ghost-action primary" type="button" @click="switchMode('login')">登录</button>
            <button v-if="mode !== 'register'" class="ghost-link" type="button" @click="switchMode('register')">注册</button>
            <button v-if="mode !== 'forgot'" class="ghost-link" type="button" @click="switchMode('forgot')">忘记密码</button>
          </div>
        </section>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.login-page {
  align-items: center;
  background:
    radial-gradient(circle at top left, rgb(255 255 255 / 72%), transparent 25%),
    linear-gradient(180deg, #d7dfd7, #cfdbcf);
  display: flex;
  min-height: 100vh;
  padding: 0;
}

.login-shell {
  background:
    radial-gradient(circle at 48% 54%, rgb(215 237 180 / 52%), transparent 18%),
    radial-gradient(circle at 43% 30%, rgb(255 236 172 / 34%), transparent 14%),
    linear-gradient(180deg, rgb(255 255 255 / 94%), rgb(245 248 240 / 88%));
  border-radius: 18px;
  box-shadow: 0 20px 45px rgb(77 92 70 / 18%);
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin: 0 auto;
  max-width: 1055px;
  min-height: 700px;
  overflow: hidden;
  width: 100%;
}

.login-visual {
  align-items: center;
  display: flex;
  justify-content: center;
  padding: 42px 12px 42px 36px;
}

.login-visual-stage {
  align-items: center;
  display: flex;
  height: 100%;
  justify-content: center;
  width: 100%;
}

.login-visual-image {
  animation: visual-slide-in 0.28s ease;
  display: block;
  max-height: 500px;
  max-width: 100%;
  object-fit: contain;
  object-position: center;
  width: 92%;
}

.login-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 84px 86px 72px 30px;
}

.login-panel-head {
  margin-bottom: 26px;
}

.login-panel-head h1 {
  color: #555758;
  font-size: 58px;
  font-weight: 600;
  letter-spacing: 0.01em;
  line-height: 1;
  margin: 0 0 28px;
}

.login-panel-head p {
  color: #626567;
  font-size: 26px;
  line-height: 1.3;
  margin: 0;
}

.auth-form {
  max-width: 410px;
}

.auth-form :deep(.el-form-item) {
  margin-bottom: 0;
  min-height: 70px;
}

.auth-form :deep(.el-input__wrapper) {
  border-radius: 8px;
  box-shadow: 0 0 0 1px #e5e7eb inset;
  min-height: 48px;
}

.auth-form :deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #bcd3b4 inset;
}

.auth-form :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px #7cb36d inset;
}

.auth-form :deep(.el-form-item.is-error .el-form-item__error) {
  color: #ff4d4f;
  font-size: 12px;
  line-height: 1.25;
  padding-top: 4px;
  position: static;
}

.auth-form :deep(.el-form-item.is-error .el-input__wrapper) {
  box-shadow: 0 0 0 1px #ff4d4f inset;
}

.auth-inline {
  display: grid;
  gap: 10px;
  grid-template-columns: minmax(0, 1fr) 122px;
  width: 100%;
}

.login-button,
.code-button,
.captcha-box,
.ghost-action,
.ghost-link {
  border: 0;
  font: inherit;
}

.login-button {
  border-radius: 6px;
  height: 48px;
  margin-top: 2px;
  width: 100%;
}

.code-button,
.captcha-box {
  align-items: center;
  border-radius: 4px;
  cursor: pointer;
  display: inline-flex;
  height: 48px;
  justify-content: center;
}

.code-button {
  background: #5b88eb;
  color: #fff;
  font-weight: 600;
}

.captcha-box {
  background: #f2ead7;
  color: #6a4020;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 22px;
  letter-spacing: 0.18em;
  text-decoration: line-through;
}

.auth-actions {
  align-items: center;
  display: flex;
  gap: 18px;
  margin-top: 18px;
}

.ghost-action {
  background: #5b88eb;
  border-radius: 6px;
  color: #fff;
  cursor: pointer;
  min-width: 66px;
  padding: 8px 16px;
}

.ghost-link {
  background: transparent;
  color: #4285f4;
  cursor: pointer;
  padding: 0;
}

.shell-switch-enter-active,
.shell-switch-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.22s ease;
}

.shell-switch-enter-from {
  opacity: 0;
  transform: translateY(18px);
}

.shell-switch-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

@keyframes visual-slide-in {
  from {
    opacity: 0;
    transform: translateX(-22px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@media (max-width: 980px) {
  .login-page {
    padding: 16px;
  }

  .login-shell {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .login-visual {
    padding: 30px 24px 0;
  }

  .login-visual-image {
    max-height: 340px;
    width: 88%;
  }

  .login-panel {
    padding: 20px 28px 38px;
  }
}

@media (max-width: 640px) {
  .login-panel-head h1 {
    font-size: 44px;
    margin-bottom: 18px;
  }

  .login-panel-head p {
    font-size: 20px;
  }

  .auth-inline {
    grid-template-columns: 1fr;
  }
}
</style>
