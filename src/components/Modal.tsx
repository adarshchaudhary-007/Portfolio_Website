'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type ModalProps = {
	open: boolean
	onClose: () => void
	title?: string
	children: React.ReactNode
}

const Modal = ({ open, onClose, title, children }: ModalProps) => {
	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose()
		}
		document.addEventListener('keydown', onKey)
		return () => document.removeEventListener('keydown', onKey)
	}, [onClose])

	return (
		<AnimatePresence>
			{open && (
				<motion.div
					className="fixed inset-0 z-[100] flex items-center justify-center p-4"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.15, ease: 'easeOut' }}
				>
					<div className="absolute inset-0 bg-black/60" onClick={onClose} />
					<motion.div
						initial={{ y: 40, opacity: 0, scale: 0.95 }}
						animate={{ y: 0, opacity: 1, scale: 1 }}
						exit={{ y: 20, opacity: 0, scale: 0.95 }}
						transition={{ duration: 0.15, ease: 'easeOut' }}
						className="relative z-[101] w-full max-w-3xl glass-effect rounded-2xl border border-white/20 shadow-2xl"
						style={{ transform: 'translateZ(0)' }}
					>
						<div className="flex items-start justify-between gap-4 p-5 border-b border-white/10">
							{title && <h3 className="text-xl font-semibold text-white">{title}</h3>}
							<button onClick={onClose} className="text-gray-300 hover:text-white">✕</button>
						</div>
						<div className="p-5 max-h-[75vh] overflow-y-auto">
							{children}
						</div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	)
}

export default Modal
