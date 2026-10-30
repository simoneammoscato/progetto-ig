
import math

def progressBar(partial, total, division=10):

    done_block= chr(0x2588)
    ongoing_block_1=chr(0x2591)
    ongoing_block_2=chr(0x2592)
    ongoing_block_3=chr(0x2593)



    fraction = partial / total
    num_done = math.floor(fraction*division)
    ongoing_fraction = fraction*division - num_done
    bar = [done_block * num_done]
    if ongoing_fraction < 0.3 and ongoing_fraction > 0:
        bar.append(ongoing_block_1)
    elif ongoing_fraction >= 0.3 and ongoing_fraction < 0.6:
        bar.append(ongoing_block_2)
    elif ongoing_fraction >= 0.6:
        bar.append(ongoing_block_3) 

    bar.extend([' '*(division-(num_done+1))])
    print('\033[H\033[J', end='')

    print(f'{fraction*100:.1f}%    |'+''.join(bar)+'|    %d / %d'%(partial, total))

