<template>
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-3 pt-3 border-top">
        <div class="d-flex align-items-center gap-2 small text-phu">
            <span>Hiển thị</span>
            <select
                :value="gioiHan"
                class="form-select form-select-sm"
                style="width: 76px; padding: 0.3rem 1.8rem 0.3rem 0.75rem;"
                @change="$emit('update:gioiHan', Number($event.target.value)); $emit('update:trangHienTai', 1)"
            >
                <option :value="5">5</option>
                <option :value="10">10</option>
                <option :value="15">15</option>
                <option :value="20">20</option>
            </select>
            <span>dòng / trang (Tổng {{ tongSo }} mục)</span>
        </div>

        <nav v-if="tongSoTrang > 1">
            <ul class="pagination pagination-sm mb-0 gap-1">
                <li class="page-item" :class="{ disabled: trangHienTai === 1 }">
                    <button class="page-link rounded-2" @click="$emit('update:trangHienTai', trangHienTai - 1)">Trước</button>
                </li>
                <li
                    v-for="p in tongSoTrang"
                    :key="p"
                    class="page-item"
                    :class="{ active: p === trangHienTai }"
                >
                    <button class="page-link rounded-2" @click="$emit('update:trangHienTai', p)">{{ p }}</button>
                </li>
                <li class="page-item" :class="{ disabled: trangHienTai === tongSoTrang }">
                    <button class="page-link rounded-2" @click="$emit('update:trangHienTai', trangHienTai + 1)">Sau</button>
                </li>
            </ul>
        </nav>
    </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
    tongSo: { type: Number, required: true },
    trangHienTai: { type: Number, required: true },
    gioiHan: { type: Number, required: true }
});

defineEmits(['update:trangHienTai', 'update:gioiHan']);

const tongSoTrang = computed(() => Math.max(1, Math.ceil(props.tongSo / props.gioiHan)));
</script>
