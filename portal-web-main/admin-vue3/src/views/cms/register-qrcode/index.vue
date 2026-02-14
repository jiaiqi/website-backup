<template>
  <div class="app-container">
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="Plus" @click="handleAdd" v-hasPermi="['cms:registerQrcode:add']">新增</el-button>
      </el-col>
    </el-row>

    <el-table v-loading="loading" :data="qrcodeList">
      <el-table-column label="ID" align="center" prop="id" width="80" />
      <el-table-column label="页面标题" align="left" prop="title" />
      <el-table-column label="横幅图片" align="center" prop="bannerImage" width="120">
        <template #default="scope">
          <el-image v-if="scope.row.bannerImage" :src="getFullImageUrl(scope.row.bannerImage)" style="width: 100px; height: 50px; object-fit: cover;" />
        </template>
      </el-table-column>
      <el-table-column label="二维码" align="center" prop="qrcodeImage" width="100">
        <template #default="scope">
          <el-image v-if="scope.row.qrcodeImage" :src="getFullImageUrl(scope.row.qrcodeImage)" style="width: 60px; height: 60px; object-fit: cover;" />
        </template>
      </el-table-column>
      <el-table-column label="背景色" align="center" prop="backgroundColor" width="100">
        <template #default="scope">
          <div class="color-preview" :style="{ backgroundColor: scope.row.backgroundColor }"></div>
          <span>{{ scope.row.backgroundColor }}</span>
        </template>
      </el-table-column>
      <el-table-column label="排序" align="center" prop="sortOrder" width="80" />
      <el-table-column label="状态" align="center" prop="status" width="100">
        <template #default="scope">
          <el-tag v-if="scope.row.status === '1'" type="success">启用</el-tag>
          <el-tag v-else type="info">禁用</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="180" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['cms:registerQrcode:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['cms:registerQrcode:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList" />

    <el-dialog :title="title" v-model="open" width="700px" append-to-body>
      <el-form ref="qrcodeRef" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="页面标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入页面标题" />
        </el-form-item>
        <el-form-item label="横幅图片" prop="bannerImage">
          <image-upload v-model="form.bannerImage" />
          <span class="text-gray text-sm">建议尺寸：1920x400像素</span>
        </el-form-item>
        <el-form-item label="二维码图片" prop="qrcodeImage">
          <image-upload v-model="form.qrcodeImage" />
          <span class="text-gray text-sm">建议尺寸：400x400像素</span>
        </el-form-item>
        <el-form-item label="描述文字">
          <el-input v-model="form.description" type="textarea" :rows="3" placeholder="请输入描述文字" />
        </el-form-item>
        <el-form-item label="背景颜色">
          <el-color-picker v-model="form.backgroundColor" />
          <span class="ml-2">{{ form.backgroundColor }}</span>
        </el-form-item>
        <el-form-item label="排序">
          <el-input-number v-model="form.sortOrder" :min="0" :max="999" />
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio label="1">启用</el-radio>
            <el-radio label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { listRegisterQrcode, getRegisterQrcode, addRegisterQrcode, updateRegisterQrcode, delRegisterQrcode } from '@/api/cms/registerQrcode'

const { proxy } = getCurrentInstance()

const baseUrl = import.meta.env.VITE_APP_BASE_API

function getFullImageUrl(url) {
  if (!url) return ''
  if (url.startsWith('http')) return url
  return baseUrl + url
}

const qrcodeList = ref([])
const open = ref(false)
const loading = ref(true)
const title = ref('')
const total = ref(0)

const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
})

const data = reactive({
  form: {},
  rules: {
    title: [{ required: true, message: '页面标题不能为空', trigger: 'blur' }],
    bannerImage: [{ required: true, message: '横幅图片不能为空', trigger: 'blur' }],
    qrcodeImage: [{ required: true, message: '二维码图片不能为空', trigger: 'blur' }]
  }
})

const { form, rules } = toRefs(data)

function getList() {
  loading.value = true
  listRegisterQrcode(queryParams.value).then(res => {
    qrcodeList.value = res.data?.list || res.list || []
    total.value = res.data?.total || res.total || 0
    loading.value = false
  })
}

function handleAdd() {
  reset()
  open.value = true
  title.value = '添加注册二维码配置'
}

function handleUpdate(row) {
  reset()
  getRegisterQrcode(row.id).then(res => {
    form.value = res.data || res
    open.value = true
    title.value = '修改注册二维码配置'
  })
}

function submitForm() {
  proxy.$refs['qrcodeRef'].validate(valid => {
    if (valid) {
      if (form.value.id) {
        updateRegisterQrcode(form.value).then(() => {
          proxy.$modal.msgSuccess('修改成功')
          open.value = false
          getList()
        })
      } else {
        addRegisterQrcode(form.value).then(() => {
          proxy.$modal.msgSuccess('新增成功')
          open.value = false
          getList()
        })
      }
    }
  })
}

function handleDelete(row) {
  proxy.$modal.confirm('是否确认删除该配置？').then(() => {
    return delRegisterQrcode(row.id)
  }).then(() => {
    getList()
    proxy.$modal.msgSuccess('删除成功')
  }).catch(() => {})
}

function cancel() {
  open.value = false
  reset()
}

function reset() {
  form.value = {
    id: undefined,
    title: undefined,
    bannerImage: undefined,
    qrcodeImage: undefined,
    description: '',
    backgroundColor: '#c41e3a',
    sortOrder: 0,
    status: '1'
  }
}

getList()
</script>

<style scoped>
.color-preview {
  width: 30px;
  height: 30px;
  border-radius: 4px;
  display: inline-block;
  vertical-align: middle;
  margin-right: 8px;
  border: 1px solid #ddd;
}
</style>
