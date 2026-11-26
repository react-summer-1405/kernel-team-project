import { useTranslation } from "react-i18next"

const CompareTechnologies = ({course}) => {

    const { t } = useTranslation()

    const technologies = course?.technologyList

    const techList = Array.isArray(technologies) ?
        technologies :
        technologies?.split(",").map((item) => item.trim()).filter(Boolean) ?? []

    return (
        <div className="p-5 flex flex-col gap-3 border-2 border-gray-200 rounded-3xl bg-(--color-Footer) dark:bg-(--color-body2)">
            <h3 className="text-lg font-bold">{t("compare.technologies")}</h3>

            {techList.length === 0 ?
                <p className="text-sm">{t("compare.noTechnologies")}</p> :

                <div className="flex flex-wrap gap-2">
                    {techList.map((tech) => (
                        <span key={tech} className="px-3 py-1 text-xs text-white rounded-full bg-(--color-PartCard)">
                            {tech}
                        </span>
                    ))}
                </div>
            }
        </div>
    )
}

export {CompareTechnologies}