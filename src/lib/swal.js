import Swal from 'sweetalert2'
export const swal = Swal.mixin({
  background: '#0f172a',
  color: '#ffffff',

  confirmButtonColor: '#2563eb',
  cancelButtonColor: '#ef4444',

  iconColor: '#3b82f6',

  customClass: {
    popup: 'rounded-2xl border border-slate-800 shadow-2xl',
    title: 'text-white',
    htmlContainer: 'text-slate-400',
  },
})
