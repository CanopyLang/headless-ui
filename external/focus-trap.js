// Focus trap FFI for Ui.Dialog
//
// Installs and releases a keyboard focus trap on a dialog element.
// The trap ensures that Tab/Shift-Tab cycles focus within the dialog
// rather than moving to elements behind it, implementing the WAI-ARIA
// dialog focus management requirement.
//
// Imported in Ui.Dialog via:
//   foreign import javascript "external/focus-trap.js" as FocusTrapFFI


// Selectors for all focusable interactive elements, in tab order.
var _FocusTrap_FOCUSABLE =
	'a[href]:not([disabled]),' +
	'area[href]:not([disabled]),' +
	'button:not([disabled]),' +
	'input:not([disabled]),' +
	'select:not([disabled]),' +
	'textarea:not([disabled]),' +
	'[tabindex]:not([tabindex="-1"]):not([disabled]),' +
	'details:not([disabled]),' +
	'summary:not([disabled])';


/**
 * Install a focus trap on the given dialog element.
 *
 * On the next animation frame (so the dialog has been rendered to the DOM):
 *   1. Queries all focusable children of the element.
 *   2. Moves focus to the first focusable child, or the dialog element itself
 *      if none are found.
 *   3. Attaches a keydown listener to the dialog element that intercepts Tab
 *      and Shift-Tab, wrapping focus within the focusable children.
 *
 * The handler reference is stored on `element.__focusTrapHandler` so it can
 * be removed by `release`.
 *
 * @canopy-type String -> Task Never ()
 * @name install
 */
var install = function(dialogId)
{
	return _Scheduler_binding(function(callback)
	{
		requestAnimationFrame(function()
		{
			var dialog = document.getElementById(dialogId);

			if (!dialog)
			{
				callback(_Scheduler_succeed(_Utils_Tuple0));
				return;
			}

			function getFocusable()
			{
				return Array.prototype.slice.call(
					dialog.querySelectorAll(_FocusTrap_FOCUSABLE)
				);
			}

			// Move focus into the dialog immediately.
			var initial = getFocusable();
			if (initial.length > 0)
			{
				initial[0].focus();
			}
			else
			{
				// Fall back to focusing the container itself (requires tabindex="-1").
				dialog.focus();
			}

			// Intercept Tab / Shift-Tab to keep focus inside the dialog.
			function trapFocus(event)
			{
				var isTab = event.key === 'Tab' || event.keyCode === 9;
				if (!isTab) { return; }

				var focusable = getFocusable();
				if (focusable.length === 0)
				{
					event.preventDefault();
					return;
				}

				var first = focusable[0];
				var last  = focusable[focusable.length - 1];

				if (event.shiftKey)
				{
					if (document.activeElement === first || !dialog.contains(document.activeElement))
					{
						event.preventDefault();
						last.focus();
					}
				}
				else
				{
					if (document.activeElement === last || !dialog.contains(document.activeElement))
					{
						event.preventDefault();
						first.focus();
					}
				}
			}

			// Remove any stale handler before installing a new one.
			if (dialog.__focusTrapHandler)
			{
				dialog.removeEventListener('keydown', dialog.__focusTrapHandler);
			}

			dialog.__focusTrapHandler = trapFocus;
			dialog.addEventListener('keydown', trapFocus);

			callback(_Scheduler_succeed(_Utils_Tuple0));
		});
	});
};


/**
 * Remove the focus trap from the given dialog element and return focus to
 * the element that had focus before the dialog was opened.
 *
 * @canopy-type String -> String -> Task Never ()
 * @name release
 */
var release = F2(function(dialogId, triggerId)
{
	return _Scheduler_binding(function(callback)
	{
		var dialog = document.getElementById(dialogId);

		if (dialog && dialog.__focusTrapHandler)
		{
			dialog.removeEventListener('keydown', dialog.__focusTrapHandler);
			delete dialog.__focusTrapHandler;
		}

		// Return focus to the trigger element that opened the dialog.
		var trigger = document.getElementById(triggerId);
		if (trigger)
		{
			trigger.focus();
		}

		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});
