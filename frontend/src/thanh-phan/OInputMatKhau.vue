<template>
    <div class="input-group">
        <input
            :value="modelValue"
            :type="hien ? 'text' : 'password'"
            class="form-control"
            :class="{ 'is-invalid': isInvalid }"
            :placeholder="placeholder"
            :required="required"
            @input="$emit('update:modelValue', $event.target.value)"
        />
        <button
            type="button"
            class="btn btn-outline-secondary px-3"
            tabindex="-1"
            @click="hien = !hien"
            :title="hien ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'"
        >
            <i class="fa-solid" :class="hien ? 'fa-eye-slash' : 'fa-eye'"></i>
        </button>
    </div>
</template>

<script setup>
import { ref } from 'vue';

defineProps({
    modelValue: { type: String, default: '' },
    placeholder: { type: String, default: '••••••••' },
    required: { type: Boolean, default: false },
    isInvalid: { type: Boolean, default: false }
});

defineEmits(['update:modelValue']);
const hien = ref(false);
</script>
