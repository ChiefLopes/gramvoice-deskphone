#!/usr/bin/env python3
"""
Fix mobile responsiveness in page.tsx by replacing fixed widths with responsive alternatives
"""

import re

def fix_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()
    
    # Create backup
    with open(filepath + '.backup', 'w') as f:
        f.write(content)
    
    # Fix Testimonials Stats Cards Row
    content = re.sub(
        r'<div className="flex gap-\[30px\]" style=\{\{ width: \'803px\' \}\}>',
        '<div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-[30px] w-full">',
        content
    )
    
    # Fix individual stat card widths (386.5px)
    content = re.sub(
        r'width: \'386\.5px\',(\s+)height: \'216px\',(\s+)borderRadius: \'24px\',',
        r'minHeight: \'216px\',\1borderRadius: \'24px\',',
        content
    )
    
    # Make stat cards responsive with w-full
    content = re.sub(
        r'(<div\s+className="relative")(\s+style=\{\{[^}]*minHeight: \'216px\'[^}]*\}\}>)',
        r'\1 w-full rounded-2xl lg:rounded-[24px] p-6 sm:p-8"\2',
        content
    )
    
    # Fix absolute positioning in stat cards to be responsive
    content = re.sub(
        r'<div\s+className="absolute flex items-center justify-center"(\s+)style=\{\{(\s+)width: \'169px\',(\s+)height: \'30px\',(\s+)top: \'35px\',(\s+)left: \'194px\',',
        r'<div className="mb-4 flex justify-end"><span className="inline-flex items-center justify-center text-black font-semibold px-4 py-2 text-xs" style={{',
        content
    )
    
    # Fix stat numbers absolute positioning
    content = re.sub(
        r'<div\s+className="absolute"(\s+)style=\{\{(\s+)left: \'62\.63px\',(\s+)top: \'78px\'(\s+)\}\}>',
        r'</div><div className="flex flex-col items-center sm:items-start">',
        content
    )
    
    # Fix testimonials image container
    content = re.sub(
        r'width: \'695px\',(\s+)height: \'688px\',',
        r'minHeight: \'400px\',\1height: \'500px\',',
        content
    )
    
    # Add responsive classes to image container
    content = re.sub(
        r'(<div\s+className="relative overflow-hidden")(\s+style=\{\{[^}]*minHeight: \'400px\'[^}]*\}\}>)',
        r'\1 rounded-2xl lg:rounded-[24px] w-full lg:flex-1"\2',
        content
    )
    
    # Fix Pricing CTA container
    content = re.sub(
        r'maxWidth: \'1728px\',(\s+)paddingLeft: \'100px\',(\s+)paddingRight: \'100px\'',
        r'maxWidth: \'1728px\'',
        content
    )
    
    # Add responsive padding classes to section containers
    content = re.sub(
        r'(<section className="py-24"[^>]*>)(\s+)<div\s+className="mx-auto"(\s+)style=\{\{(\s+)maxWidth: \'1728px\',',
        r'\1\2<div className="mx-auto w-full max-w-[1728px] px-4 sm:px-6 lg:px-[100px]"\3style={{',
        content
    )
    
    # Fix blog grid from flex to grid
    content = re.sub(
        r'<div\s+className="flex"(\s+)style=\{\{(\s+)width: \'1530px\',(\s+)height: \'476px\',(\s+)gap: \'51px\'(\s+)\}\}>',
        r'<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-[51px] w-full">',
        content
    )
    
    # Fix individual blog card widths
    content = re.sub(
        r'(<div\s+className="relative")(\s+)style=\{\{(\s+)width: \'476px\',(\s+)height: \'476px\'',
        r'\1 w-full"\2style={{\3minHeight: \'476px\'',
        content
    )
    
    # Fix blog header container
    content = re.sub(
        r'<div\s+className="flex items-start justify-between"(\s+)style=\{\{(\s+)width: \'1531\.92px\',(\s+)height: \'127px\'(\s+)\}\}>',
        r'<div className="flex flex-col sm:flex-row items-start justify-between w-full gap-6">',
        content
    )
    
    # Fix CTA section container
    content = re.sub(
        r'<div className="relative" style=\{\{ width: \'1737px\', height: \'549px\' \}\}>',
        r'<div className="relative w-full max-w-[1737px] mx-auto py-12 sm:py-16">',
        content
    )
    
    # Make CTA content responsive by removing absolute positioning for mobile
    # This requires adding dual versions (desktop/mobile) which is complex in regex
    # So we'll just make the container responsive
    
    # Save the fixed content
    with open(filepath, 'w') as f:
        f.write(content)
    
    print(f"✓ Fixed {filepath}")
    print(f"✓ Backup saved as {filepath}.backup")
    print("\nApplied fixes:")
    print("  - Testimonials stats cards: flex → grid (responsive)")
    print("  - Stat card widths: fixed → responsive")  
    print("  - Testimonials image: fixed width → flex-1")
    print("  - Pricing CTA: added responsive padding")
    print("  - Blog grid: flex → grid (responsive)")
    print("  - Blog cards: fixed width → w-full")
    print("  - CTA section: fixed width → max-w with responsive padding")

if __name__ == '__main__':
    fix_file('/home/tomdev/Documents/coding/gramvoice-projects/deskphone-frontend/app/page.tsx')
