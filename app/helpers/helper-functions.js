import moment from 'moment'

export function AmPm(datestring) {
	if (!datestring) return ''
	const timearray = datestring.split(':')
	const hours = parseInt(timearray[0])
	const AmOrPm = hours >= 12 ? 'pm' : 'am'
	const hours12 = hours > 12 ? hours % 12 : hours
	const minutes = timearray[1]
	return hours12 + ':' + minutes + ' ' + AmOrPm
}

export function makeSeasonLabel(year1, year2) {
	return year1.format('YYYY') + ' Fall  -> ' + year2.format('YYYY') + ' Spring '
}

export function getGameLevelCode(stat) {
	const Year = parseInt(moment(stat.date).format('YYYY'))
	let level = ''
	if (Year === 2007 || Year === 2008 || Year === 2009 || Year === 2011) {
		if (stat.game_level === 'A') {
			level = 'D1'
		} else if (stat.game_level === 'B') {
			level = 'D3'
		} else {
			level = stat.game_level
		}
	} else if (Year === 2010 || Year === 2013 || Year === 2014 || Year === 2015) {
		if (stat.game_level === 'A') {
			level = 'D2'
		} else if (stat.game_level === 'B') {
			level = 'D3'
		} else {
			level = stat.game_level
		}
	} else if (Year === 2012) {
		if (stat.game_level === 'A') {
			level = 'D1'
		} else if (stat.game_level === 'B') {
			level = 'D2'
		} else {
			level = stat.game_level
		}
	} else if (stat.game_level === 'A') {
		level = 'A'
	} else if (stat.game_level === 'B') {
		level = 'B'
	} else if (stat.game_level === 'C') {
		level = 'C'
	} else {
		level = stat.game_level
	}
	return level
}
