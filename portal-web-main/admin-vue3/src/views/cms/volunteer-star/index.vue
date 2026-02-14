<template>
  <div class="app-container">
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="Plus" @click="handleAdd" v-hasPermi="['cms:volunteerStar:add']">新增</el-button>
      </el-col>
    </el-row>

    <el-table v-loading="loading" :data="starList">
      <el-table-column label="ID" align="center" prop="id" width="80" />
      <el-table-column label="头像" align="center" prop="avatar" width="100">
        <template #default="scope">
          <el-avatar v-if="scope.row.avatar" :src="getFullImageUrl(scope.row.avatar)" :size="60" />
          <el-avatar v-else :size="60" icon="User" />
        </template>
      </el-table-column>
      <el-table-column label="姓名" align="center" prop="name" width="120" />
      <el-table-column label="服务时长" align="center" width="120">
        <template #default="scope">
          <span class="text-primary font-bold">{{ scope.row.serviceHours }}小时</span>
        </template>
      </el-table-column>
      <el-table-column label="个人链接" align="left" prop="profileUrl" :show-overflow-tooltip="true" />
      <el-table-column label="排序" align="center" prop="sortOrder" width="80" />
      <el-table-column label="状态" align="center" prop="status" width="100">
        <template #default="scope">
          <el-tag v-if="scope.row.status === '1'" type="success">启用</el-tag>
          <el-tag v-else type="info">禁用</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="180" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['cms:volunteerStar:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['cms:volunteerStar:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList" />

    <el-dialog :title="title" v-model="open" width="600px" append-to-body>
      <el-form ref="starRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="姓名" prop="name">
          <el-input v-model="form.name" placeholder="请输入志愿者姓名" />
        </el-form-item>
        <el-form-item label="头像" prop="avatar">
          <image-upload v-model="form.avatar" />
        </el-form-item>
        <el-form-item label="服务时长" prop="serviceHours">
          <el-input-number v-model="form.serviceHours" :min="0" :max="999999" />
          <span class="ml-2">小时</span>
        </el-form-item>
        <el-form-item label="个人链接">
          <el-input v-model="form.profileUrl" placeholder="请输入个人详情页链接（可选）" />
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
import { listVolunteerStar, getVolunteerStar, addVolunteerStar, updateVolunteerStar, delVolunteerStar } from '@/api/cms/volunteerStar'

const { proxy } = getCurrentInstance()

const baseUrl = import.meta.env.VITE_APP_BASE_API

function getFullImageUrl(url) {
  if (!url) return ''
  if (url.startsWith('http')) return url
  return baseUrl + url
}

const starList = ref([])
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
    name: [{ required: true, message: '姓名不能为空', trigger: 'blur' }],
    avatar: [{ required: true, message: '头像不能为空', trigger: 'blur' }],
    serviceHours: [{ required: true, message: '服务时长不能为空', trigger: 'blur' }]
  }
})

const { form, rules } = toRefs(data)

function getList() {
  loading.value = true
  listVolunteerStar(queryParams.value).then(res => {
    starList.value = res.data?.list || res.list || []
    total.value = res.data?.total || res.total || 0
    loading.value = false
  })
}

function handleAdd() {
  reset()
  open.value = true
  title.value = '添加志愿者之星'
}

function handleUpdate(row) {
  reset()
  getVolunteerStar(row.id).then(res => {
    form.value = res.data || res
    open.value = true
    title.value = '修改志愿者之星'
  })
}

function submitForm() {
  proxy.$refs['starRef'].validate(valid => {
    if (valid) {
      if (form.value.id) {
        updateVolunteerStar(form.value).then(() => {
          proxy.$modal.msgSuccess('修改成功')
          open.value = false
          getList()
        })
      } else {
        addVolunteerStar(form.value).then(() => {
          proxy.$modal.msgSuccess('新增成功')
          open.value = false
          getList()
        })
      }
    }
  })
}

function handleDelete(row) {
  proxy.$modal.confirm('是否确认删除该志愿者之星？').then(() => {
    return delVolunteerStar(row.id)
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
    name: undefined,
    avatar: undefined,
    serviceHours: 0,
    profileUrl: '',
    sortOrder: 0,
    status: '1'
  }
}

getList()
</script>
