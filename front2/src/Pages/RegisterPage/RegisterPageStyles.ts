export const styles = {

    PAGE: `flex flex-col w-full min-h-[calc(100vh-4rem)]
        bg-[#F7F8FA] text-[#151D2C]
        px-4 py-4
        sm:px-6 sm:py-5
        md:px-8 md:py-6
        lg:px-12 lg:py-8
        xl:px-16 xl:py-8
        2xl:px-20 2xl:py-10`,

    CONTAINER: `flex flex-col items-center justify-center mx-auto w-full
        max-w-sm
        sm:max-w-md
        md:max-w-md
        lg:max-w-lg
        xl:max-w-lg
        2xl:max-w-xl`,

    CARD: `flex flex-col w-full bg-white border border-[#151D2C]/10 rounded-2xl shadow-sm
        p-4 gap-3
        sm:p-5 sm:gap-4
        md:p-6 md:gap-4
        lg:p-7 lg:gap-5
        xl:p-8 xl:gap-5
        2xl:p-10 2xl:gap-6`,

    HEADER: `flex flex-col items-center text-center
        gap-1
        sm:gap-2
        md:gap-2
        lg:gap-3
        xl:gap-3
        2xl:gap-4`,

    TITLE: `font-bold text-[#151D2C]
        text-xl
        sm:text-2xl
        md:text-2xl
        lg:text-3xl
        xl:text-3xl
        2xl:text-4xl`,

    SUBTITLE: `text-[#151D2C]/60
        text-xs
        sm:text-sm
        md:text-sm
        lg:text-base
        xl:text-base
        2xl:text-lg`,

    FORM: `flex flex-col w-full
        gap-2.5
        sm:gap-3
        md:gap-3
        lg:gap-3.5
        xl:gap-4
        2xl:gap-5`,

    FIELD: `flex flex-col w-full
        gap-1
        sm:gap-1.5
        md:gap-1.5
        lg:gap-1.5
        xl:gap-2
        2xl:gap-2`,

    LABEL: `font-medium text-[#151D2C]
        text-xs
        sm:text-sm
        md:text-sm
        lg:text-sm
        xl:text-base
        2xl:text-base`,

    INPUT: `w-full bg-[#F7F8FA] border border-[#151D2C]/15 rounded-lg outline-none transition
        px-3 py-2 text-sm
        sm:px-3.5 sm:py-2.5 sm:text-sm
        md:px-4 md:py-2.5 md:text-base
        lg:px-4 lg:py-2.5 lg:text-base
        xl:px-4 xl:py-3 xl:text-base
        2xl:px-5 2xl:py-3 2xl:text-lg
        focus:border-[#C9A20F] focus:ring-2 focus:ring-[#FDCD1D]/20`,

    ERROR: `block min-h-4 text-rose-600 text-[11px]
        sm:min-h-4 sm:text-xs
        md:min-h-4 md:text-xs
        lg:min-h-4 lg:text-xs
        xl:min-h-5 xl:text-sm
        2xl:min-h-5 2xl:text-sm`,

    BUTTON: `w-full bg-[#FDCD1D] text-[#151D2C] rounded-lg cursor-pointer font-semibold transition
        py-2 text-sm
        sm:py-2.5 sm:text-sm
        md:py-2.5 md:text-base
        lg:py-3 lg:text-base
        xl:py-3 xl:text-base
        2xl:py-3.5 2xl:text-lg
        hover:bg-[#EAC019] active:scale-[0.99]`,

    FOOTER: `text-center text-[#151D2C]/70
        text-xs
        sm:text-sm
        md:text-sm
        lg:text-sm
        xl:text-base
        2xl:text-lg`,

    LINK: `text-[#B18D08] font-semibold hover:underline cursor-pointer`,

}
