<template>
  <div class="app-container">
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="Plus" @click="handleAdd" v-hasPermi="['cms:volunteerStatistics:add']">新增</el-button>
      </el-col>
    </el-row>

    <el-table v-loading="loading" :data="statisticsList">
      <el-table-column label="ID" align="center" prop="id" width="80" />
      <el-table-column label="统计项名称" align="left" prop="statName" />
      <el-table-column label="统计项Key" align="center" prop="statKey" width="150" />
      <el-table-column label="统计值" align="center" prop="statValue" width="120">
        <template #default="scope">
          <span class="text-primary font-bold">{{ formatNumber(scope.row.statValue) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="单位" align="center" prop="unit" width="80" />
      <el-table-column label="排序" align="center" prop="sortOrder" width="80" />
      <el-table-column label="状态" align="center" prop="status" width="100">
        <template #default="scope">
          <el-tag v-if="scope.row.status === '1'" type="success">启用</el-tag>
          <el-tag v-else type="info">禁用</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="180" class-name="small-padding fixed-width">
        <template #default="scope">
          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['cms:volunteerStatistics:edit']">修改</el-button>
          <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['cms:volunteerStatistics:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList" />

    <el-dialog :title="title" v-model="open" width="600px" append-to-body>
      <el-form ref="statisticsRef" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="统计项Key" prop="statKey">
          <el-input v-model="form.statKey" placeholder="请输入统计项Key，如：total_users" />
        </el-form-item>
        <el-form-item label="统计项名称" prop="statName">
          <el-input v-model="form.statName" placeholder="请输入统计项名称，如：注册用户数" />
        </el-form-item>
        <el-form-item label="统计值" prop="statValue">
          <el-input-number v-model="form.statValue" :min="0" :max="999999999" style="width: 200px" />
        </el-form-item>
        <el-form-item label="单位">
          <el-input v-model="form.unit" placeholder="请输入单位，如：人、个、次、小时" style="width: 200px" />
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
import { listVolunteerStatistics, getVolunteerStatistics, addVolunteerStatistics, updateVolunteerStatistics, delVolunteerStatistics } from '@/api/cms/volunteerStatistics'

const { proxy } = getCurrentInstance()

const statisticsList = ref([])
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
    statKey: [{ required: true, message: '统计项Key不能为空', trigger: 'blur' }],
    statName: [{ required: true, message: '统计项名称不能为空', trigger: 'blur' }],
    statValue: [{ required: true, message: '统计值不能为空', trigger: 'blur' }]
  }
})

const { form, rules } = toRefs(data)

function formatNumber(num) {
  if (!num) return '0'
  return num.toLocaleString('zh-CN')
}

function getList() {
  loading.value = true
  listVolunteerStatistics(queryParams.value).then(res => {
    statisticsList.value = res.data?.list || res.list || []
    total.value = res.data?.total || res.total || 0
    loading.value = false
  })
}

function handleAdd() {
  reset()
  open.value = true
  title.value = '添加志愿者统计'
}

function handleUpdate(row) {
  reset()
  getVolunteerStatistics(row.id).then(res => {
    form.value = res.data || res
    open.value = true
    title.value = '修改志愿者统计'
  })
}

function submitForm() {
  proxy.$refs['statisticsRef'].validate(valid => {
    if (valid) {
      if (form.value.id) {
        updateVolunteerStatistics(form.value).then(() => {
          proxy.$modal.msgSuccess('修改成功')
          open.value = false
          getList()
        })
      } else {
        addVolunteerStatistics(form.value).then(() => {
          proxy.$modal.msgSuccess('新增成功')
          open.value = false
          getList()
        })
      }
    }
  })
}

function handleDelete(row) {
  proxy.$modal.confirm('是否确认删除该统计项？').then(() => {
    return delVolunteerStatistics(row.id)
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
    statKey: undefined,
    statName: undefined,
    statValue: 0,
    unit: '',
    sortOrder: 0,
    status: '1'
  }
}

getList()
</script>
