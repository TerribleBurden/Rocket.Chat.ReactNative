import { useEffect, useRef } from 'react';
import { Dimensions, Keyboard } from 'react-native';

// Use screen dimensions (not window / safe-area frame) so the soft keyboard
// resizing the activity on Android (windowSoftInputMode="adjustResize") does
// not get misread as a rotation and dismiss the keyboard we just opened.
const isPortrait = () => {
	const { width, height } = Dimensions.get('screen');
	return width < height;
};

export const useCloseKeyboardWhenOrientationChanges = () => {
	const previousOrientation = useRef(isPortrait());

	useEffect(() => {
		const subscription = Dimensions.addEventListener('change', () => {
			const portrait = isPortrait();
			if (previousOrientation.current !== portrait) {
				previousOrientation.current = portrait;
				Keyboard.dismiss();
			}
		});

		return () => subscription.remove();
	}, []);
};
