<template>
  <div>
    <div class="page-head">
      <div class="page-title">企业全景画像</div>
      <div class="head-right search-bar">
        <el-select v-model="country" placeholder="全部国家" clearable size="default" style="width:130px">
          <el-option v-for="c in countries" :key="c" :label="c" :value="c" />
        </el-select>
        <el-select v-model="grade" placeholder="全部评级" clearable style="width:110px">
          <el-option v-for="g in ['AA','A','B+','B','B-','C','D']" :key="g" :label="g" :value="g" />
        </el-select>
        <el-input v-model="kw" placeholder="名称/注册号/LEI" clearable style="width:200px" @keyup.enter="noop" />
        <el-button type="primary" :icon="Search" @click="noop">搜索</el-button>
      </div>
    </div>
    <el-card>
      <el-table :data="filtered" @row-click="r => $router.push('/product/company/' + r.id)" style="cursor:pointer">
        <el-table-column prop="name" label="企业名称" min-width="220" show-overflow-tooltip />
        <el-table-column label="国家/地区" width="110"><template #default="{ row }">{{ row.flag }} {{ row.country }}</template></el-table-column>
        <el-table-column prop="ind" label="行业" width="120" />
        <el-table-column label="信用评级" width="90"><template #default="{ row }"><span class="grade-badge" :class="gradeClass(row.grade)">{{ row.grade }}</span></template></el-table-column>
        <el-table-column label="综合评分" width="140">
          <template #default="{ row }">
            <div style="display:flex;align-items:center;gap:8px"><b style="min-width:24px">{{ row.score }}</b><el-progress :percentage="row.score" :stroke-width="8" :show-text="false" style="flex:1" /></div>
          </template>
        </el-table-column>
        <el-table-column label="风险提示" min-width="170"><template #default="{ row }"><el-tag :type="row.warnType" size="small" effect="plain">{{ row.warn }}</el-tag></template></el-table-column>
        <el-table-column prop="upd" label="数据更新" width="100" />
        <el-table-column label="操作" width="100" fixed="right"><template #default="{ row }"><el-button size="small" @click.stop="$router.push('/product/company/' + row.id)">查看详情</el-button></template></el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { COMPANIES, gradeClass } from '../data/mock'

const kw = ref(''); const country = ref(''); const grade = ref('')
const countries = [...new Set(COMPANIES.map(c => c.country))]
const noop = () => {}
const filtered = computed(() => COMPANIES.filter(c =>
  (!kw.value || (c.name + c.regno).toLowerCase().includes(kw.value.toLowerCase())) &&
  (!country.value || c.country === country.value) && (!grade.value || c.grade === grade.value)
))
</script>
