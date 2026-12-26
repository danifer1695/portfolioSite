import { useTranslations } from 'next-intl';
import { cn } from '@/lib/cn';
import { fieldProblem, isFilledIn, MIN_MESSAGE, type FieldName } from '@/lib/contact-form';
import { Stop } from './Stop';

//The maximum lengths are the API's
const attributes: Record<FieldName, { required?: boolean; maxLength: number; autoComplete: string }> = {
	name: { required: true, maxLength: 100, autoComplete: 'name' },
	email: { required: true, maxLength: 254, autoComplete: 'email' },
	company: { maxLength: 100, autoComplete: 'organization' },
	message: { required: true, maxLength: 5000, autoComplete: 'off' },
};

const control = `
	block
	min-h-[46px]
	w-full
	rounded-sm
	border-2
	border-field-border
	bg-panel
	px-3
	py-2.5
	focus:border-rule
	focus:outline-3
	focus:outline-offset-1
	focus:outline-focus-ring
	aria-invalid:border-error-fg
`;

type FormStopProps = {
	field: FieldName;
	value: string;
	marked: boolean; //refused by the last attempt to send
	readOnly: boolean;
	messageRows: number;
	onChange: (value: string) => void;
};

export function FormStop({ field, value, marked, readOnly, messageRows, onChange }: FormStopProps) {
	const t = useTranslations('pages.contact.form');
	const problem = marked ? fieldProblem(field, value) : null;
	const hintId = `${field}-hint`;

	const props = {
		...attributes[field],
		id: field,
		name: field,
		value,
		readOnly,
		'aria-invalid': problem ? true : undefined,
		'aria-describedby': problem ? hintId : undefined,
		onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(event.target.value),
	};

	return (
		<Stop state={problem ? 'wrong' : isFilledIn(field, value) ? 'valid' : 'empty'}>
			<label htmlFor={field} className="mb-[5px] block font-bold text-heading">
				{t(field)}
				{field === 'company' && <small className="text-sm font-medium text-muted"> {t('optional')}</small>}
			</label>
			{field === 'message' ? (
				<textarea {...props} rows={messageRows} className={cn(control, 'resize-y')} />
			) : (
				<input {...props} type={field === 'email' ? 'email' : 'text'} className={control} />
			)}
			{problem && (
				<p id={hintId} className="mt-1 text-[15px] font-semibold text-error-fg">
					{t(`problems.${problem}`, { min: MIN_MESSAGE })}
				</p>
			)}
		</Stop>
	);
}
