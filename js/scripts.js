// Mob. viewport
initAdaptiveViewport()


// Swiper accessibility messages
const swiperA11y = {
	prevSlideMessage: 'Предыдущий слайд',
	nextSlideMessage: 'Следующий слайд',
	firstSlideMessage: 'Это первый слайд',
	lastSlideMessage: 'Это последний слайд',
	paginationBulletMessage: 'Перейти к слайду {{index}}'
}


document.addEventListener('DOMContentLoaded', function() {
	// Prizes slider
	document.querySelectorAll('.prizes .swiper').forEach(el => {
		const parent = el.parentElement

		const setArrowsTop = swiper => {
			setTimeout(() => {
				const image = swiper.el.querySelector('.image')

				parent.querySelectorAll('.swiper-button-next, .swiper-button-prev').forEach(btn => {
					btn.style.top = image.offsetHeight * 0.5 + 'px'
				})
			})
		}

		new Swiper(el, {
			loop: false,
			speed: 500,
			watchSlidesProgress: true,
			slideActiveClass: 'active',
			slideVisibleClass: 'visible',
			observer: true,
			observeParents: true,
			a11y: swiperA11y,
			navigation: {
				nextEl: parent.querySelector('.swiper-button-next'),
				prevEl: parent.querySelector('.swiper-button-prev')
			},
			pagination: {
				el: parent.querySelector('.swiper-pagination'),
				type: 'bullets',
				clickable: true,
				bulletActiveClass: 'active'
			},
			breakpoints: {
				0: {
					spaceBetween: getCssVar(el, '--spaceBetween-0'),
					slidesPerView: getCssVar(el, '--slidesPerView-0')
				},
				768: {
					spaceBetween: getCssVar(el, '--spaceBetween-768'),
					slidesPerView: getCssVar(el, '--slidesPerView-768')
				},
				1024: {
					spaceBetween: getCssVar(el, '--spaceBetween-1024'),
					slidesPerView: getCssVar(el, '--slidesPerView-1024')
				},
				1280: {
					spaceBetween: getCssVar(el, '--spaceBetween-1280'),
					slidesPerView: getCssVar(el, '--slidesPerView-1280')
				}
			},
			on: {
				init: setArrowsTop,
				resize: setArrowsTop,
				observerUpdate: setArrowsTop
			}
		})
	})


	// How participate slider, only up to 1023px
	const howParticipateMq = window.matchMedia('(max-width: 1023px)')

	const initHowParticipate = () => {
		document.querySelectorAll('.how_participate .swiper').forEach(el => {
			if (!howParticipateMq.matches) {
				el.swiper?.destroy(true, true)
				return
			}

			if (el.swiper) return

			new Swiper(el, {
				loop: false,
				speed: 500,
				watchSlidesProgress: true,
				slideActiveClass: 'active',
				slideVisibleClass: 'visible',
				a11y: swiperA11y,
				pagination: {
					el: el.parentElement.querySelector('.swiper-pagination'),
					type: 'bullets',
					clickable: true,
					bulletActiveClass: 'active'
				},
				breakpoints: {
					0: {
						spaceBetween: getCssVar(el, '--spaceBetween-0'),
						slidesPerView: getCssVar(el, '--slidesPerView-0')
					},
					768: {
						spaceBetween: getCssVar(el, '--spaceBetween-768'),
						slidesPerView: getCssVar(el, '--slidesPerView-768')
					}
				}
			})
		})
	}

	initHowParticipate()

	howParticipateMq.addEventListener('change', initHowParticipate)
})


// Accordion
document.addEventListener('click', e => {
	const head = e.target.closest('.accordion_item > .top')

	if (!head) return

	const item = head.parentElement,
		accordion = item.closest('.accordion'),
		isOpen = item.classList.contains('active')

	if (!isOpen && !accordion.classList.contains('multiple')) {
		accordion.querySelectorAll('.accordion_item.active').forEach(el => toggleAccordionItem(el, false))
	}

	toggleAccordionItem(item, !isOpen)
})


// Tabs
document.addEventListener('click', e => {
	const btn = e.target.closest('.tabs .btn')

	if (!btn || btn.classList.contains('active')) return

	const container = btn.closest('.tabs_container'),
		index = [...btn.parentElement.children].indexOf(btn)

	btn.parentElement.querySelectorAll(':scope > .btn').forEach((el, i) => el.classList.toggle('active', i === index))
	container.querySelectorAll('.tab_content').forEach((el, i) => el.classList.toggle('active', i === index))
})
