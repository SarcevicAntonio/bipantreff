import { fromZonedTime } from 'date-fns-tz';
import { TIMEZONE } from '$lib/dates';
import termine from '../../termine.txt?raw';
export const prerender = true;
function isTruthy<T>(value?: T | undefined | null | false | ''): value is T {
	return !!value;
}
export const load = () => {
	return {
		dates: termine
			.split('\n')
			.map((date) => date.trim())
			.filter(isTruthy)
			.map((date) => {
				const start = fromZonedTime(`${date}T19:00:00`, TIMEZONE);
				if (isNaN(start.valueOf())) return undefined;
				const end = fromZonedTime(`${date}T22:00:00`, TIMEZONE);
				return { string: date, start, end };
			})
			.filter(isTruthy)
			.filter((date) => date.end.valueOf() >= new Date().valueOf())
	};
};
