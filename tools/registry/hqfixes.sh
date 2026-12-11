#!/bin/sh
# manual fixes after hq.py (found in the 2026-12-10 visual review of every cut-out)
python3 hqfix.py blank-packaging-pk-21-front blank-product-c-pr-11-front blank-product-c-pr-12-front productory-mobi-mobile-14-front productory-wall-02-front
# tee-u5 front uses the older cut-out (see data.py); h7-33 is left out of the Studio
